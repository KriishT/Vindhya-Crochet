import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { mergeCatalog, mergeCategories, readCatalog, storePhoto, writeCatalog } from "@/lib/catalog";
import type { Category, Product } from "@/lib/products";

export const runtime = "nodejs";
export const maxDuration = 60;

const cookieName = "__Host-crochet-editor";
const sessionAge = 60 * 60 * 24 * 90;
const headers = {
  "Cache-Control": "private, no-store",
  "Referrer-Policy": "no-referrer",
  "X-Robots-Tag": "noindex, nofollow",
  "X-Content-Type-Options": "nosniff",
};
const maxPhotoBytes = 900_000;
const maxPhotos = 4;

function reply(status: number, body: object, extraHeaders?: HeadersInit) {
  const responseHeaders = new Headers(headers);
  new Headers(extraHeaders).forEach((value, key) => responseHeaders.set(key, value));
  return Response.json(body, { status, headers: responseHeaders });
}

function secret() {
  const key = process.env.SHOP_EDITOR_KEY;
  return key && /^[a-f0-9]{64}$/.test(key) ? key : undefined;
}

function equal(a: string, b: string) {
  const received = Buffer.from(a);
  const expected = Buffer.from(b);
  return received.length === expected.length && timingSafeEqual(received, expected);
}

function sessionToken(key: string) {
  return createHmac("sha256", key).update("vindhya-crochet-editor:v1").digest("hex");
}

function versionOf(product: Product | Category) {
  return createHash("sha256").update(JSON.stringify(product)).digest("hex");
}

function authorized(request: Request, key: string) {
  const cookie = request.headers.get("cookie")?.split(";").map((part) => part.trim())
    .find((part) => part.startsWith(cookieName + "="));
  return equal(cookie?.slice(cookieName.length + 1) ?? "", sessionToken(key));
}

function field(form: FormData, name: string) {
  const value = form.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function GET(request: Request) {
  const key = secret();
  const signedIn = !!key && authorized(request, key);
  if (new URL(request.url).searchParams.get("catalog") !== "1") {
    return new Response(signedIn ? editorPage : lockedPage, {
      headers: {
        ...headers,
        "Content-Type": "text/html; charset=utf-8",
        "Content-Security-Policy": "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; img-src 'self' blob: https:; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
      },
    });
  }
  if (!key) return reply(503, { error: "The shop editor is waiting for setup." });
  if (!signedIn) return reply(401, { error: "Open your private link to sign in." });
  try {
    const { state } = await readCatalog();
    const products = mergeCatalog(state.entries)
      .map((product) => ({ ...product, version: versionOf(product) }))
      .sort((a, b) => a.name.localeCompare(b.name));
    const categories = mergeCategories(state.categories)
      .map((category) => ({ ...category, version: versionOf(category) }));
    return reply(200, { products, categories });
  } catch {
    console.error("Shop editor could not load the catalog");
    return reply(503, { error: "The shop catalog is unavailable. Please try again." });
  }
}

export async function POST(request: Request) {
  const key = secret();
  if (!key) return reply(503, { error: "The shop editor is waiting for setup." });
  if (request.headers.get("x-shop-editor") !== "1" ||
      request.headers.get("origin") !== new URL(request.url).origin) {
    return reply(403, { error: "Open the shop editor and try again." });
  }
  const action = new URL(request.url).searchParams;
  if (action.get("sign-in") === "1") {
    const token = request.headers.get("x-shop-editor-key") ?? "";
    if (!equal(token, key)) return reply(401, { error: "This private link is invalid." });
    return reply(200, {}, {
      "Set-Cookie": cookieName + "=" + sessionToken(key) +
        "; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=" + sessionAge,
    });
  }
  if (!authorized(request, key)) return reply(401, { error: "Open your private link to sign in again." });
  if (action.get("sign-out") === "1") {
    return reply(200, {}, {
      "Set-Cookie": cookieName + "=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0",
    });
  }
  if (Number(request.headers.get("content-length")) > 4_000_000) {
    return reply(413, { error: "The photos are too large. Try fewer photos." });
  }
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(400, { error: "The product could not be read. Please try again." });
  }
  if (action.get("category") === "1") return saveCategory(form);
  const id = field(form, "id");
  const name = field(form, "name");
  const category = field(form, "category");
  const description = field(form, "description");
  const priceText = field(form, "price");
  const price = priceText ? Number(priceText) : undefined;
  if (!name || name.length > 100 || !description || description.length > 1500 ||
      !category ||
      (priceText && (!/^\d{1,7}(?:\.\d{1,2})?$/.test(priceText) || !Number.isFinite(price)))) {
    return reply(400, { error: "Check the name, description, category and price." });
  }

  try {
    const photoData = await readPhotos(form, maxPhotos);
    let uploaded: string[] | undefined;
    for (let attempt = 0; attempt < 6; attempt++) {
      const { revision, state } = await readCatalog();
      if (!mergeCategories(state.categories).some((item) => item.id === category)) {
        return reply(400, { error: "Choose a category from the list." });
      }
      const products = mergeCatalog(state.entries);
      const existing = id ? products.find((product) => product.id === id) : undefined;
      if (id && (!existing || versionOf(existing) !== field(form, "version"))) {
        return reply(409, { error: "This product changed since you opened it. Reload the page and try again." });
      }
      if (products.some((product) => product.id !== id && product.name.toLowerCase() === name.toLowerCase())) {
        return reply(409, { error: "A product with this name already exists. Choose it from the list to edit." });
      }
      if (!existing && !photoData.length) return reply(400, { error: "Add at least one photo for a new product." });

      uploaded ??= await Promise.all(photoData.map((photo) => storePhoto(photo.key, "image/jpeg", photo.bytes)));
      const replacePhotos = uploaded.length > 0 && field(form, "photoMode") === "replace";
      const images = [...new Set([...(replacePhotos ? [] : existing?.images ?? []), ...uploaded])];
      const slug = name.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-")
        .slice(0, 70).replace(/^-|-$/g, "") || "product";
      const productId = existing?.id ?? (products.some((product) => product.id === slug)
        ? slug + "-" + createHash("sha256").update(name).digest("hex").slice(0, 12)
        : slug);
      if (!existing && products.some((product) => product.id === productId)) {
        return reply(409, { error: "Choose a more distinctive name for this product." });
      }
      state.entries[productId] = {
        ...state.entries[productId],
        name,
        category,
        description,
        price: price ?? existing?.price,
        soldOut: field(form, "soldOut") === "1",
        images,
        relatedGroup: existing?.category === category ? existing.relatedGroup
          : category === "flowers" ? "single-flowers" : category,
      };
      if (await writeCatalog(revision, state)) return reply(200, { id: productId, name });
    }
  } catch (error) {
    if (error instanceof PhotoError) return reply(400, { error: error.message });
    console.error("Shop editor could not save the product");
  }
  return reply(503, { error: "The shop is busy. Please try again." });
}

class PhotoError extends Error {}

async function readPhotos(form: FormData, limit: number) {
  const files = form.getAll("photos");
  if (files.length > limit) throw new PhotoError("Too many photos were selected.");
  return Promise.all(files.map(async (file) => {
    if (typeof file === "string" || file.type !== "image/jpeg" ||
        file.size < 4 || file.size > maxPhotoBytes) {
      throw new PhotoError("A photo is too large or could not be read.");
    }
    const bytes = await file.arrayBuffer();
    const [a, b, c] = new Uint8Array(bytes, 0, 3);
    if (a !== 255 || b !== 216 || c !== 255) throw new PhotoError("A photo could not be read.");
    return { bytes, key: createHash("sha256").update(Buffer.from(bytes)).digest("hex") + ".jpg" };
  }));
}

async function saveCategory(form: FormData) {
  const id = field(form, "id");
  const name = field(form, "name");
  const description = field(form, "description");
  if (!name || name.length > 70 || description.length > 350) {
    return reply(400, { error: "Use a category name under 70 characters and a short description." });
  }
  try {
    const [photo] = await readPhotos(form, 1);
    let uploaded: string | undefined;
    for (let attempt = 0; attempt < 6; attempt++) {
      const { revision, state } = await readCatalog();
      const catalog = mergeCategories(state.categories);
      const existing = id ? catalog.find((category) => category.id === id) : undefined;
      if (id && (!existing || versionOf(existing) !== field(form, "version"))) {
        return reply(409, { error: "This category changed since you opened it. Reload and try again." });
      }
      if (catalog.some((category) => category.id !== id && category.name.toLowerCase() === name.toLowerCase())) {
        return reply(409, { error: "A category with this name already exists." });
      }
      if (!existing && !photo) return reply(400, { error: "Choose a cover photo for the new category." });
      const slug = name.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-")
        .slice(0, 65).replace(/^-|-$/g, "");
      const categoryId = existing?.id ?? (slug && !catalog.some((category) => category.id === slug)
        ? slug : (slug || "category") + "-" + createHash("sha256").update(name).digest("hex").slice(0, 12));
      if (!existing && catalog.some((category) => category.id === categoryId)) {
        return reply(409, { error: "Choose a more distinctive category name." });
      }
      if (photo && !uploaded) uploaded = await storePhoto(photo.key, "image/jpeg", photo.bytes);
      const coverImage = uploaded ?? existing?.coverImage;
      if (!coverImage) return reply(400, { error: "Choose a cover photo for the new category." });
      const updated = { id: categoryId, name, description, coverImage };
      (state.categories ??= {})[categoryId] = updated;
      if (await writeCatalog(revision, state)) return reply(200, { id: categoryId, name });
    }
  } catch (error) {
    if (error instanceof PhotoError) return reply(400, { error: error.message });
    console.error("Shop editor could not save the category");
  }
  return reply(503, { error: "The shop is busy. Please try again." });
}

const editorPage = String.raw`
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Update my shop · Vindhya Crochets</title>
<style>
  :root { color-scheme: light; font: 17px/1.5 system-ui, sans-serif; color: #492733; background: #fff3f3 }
  * { box-sizing: border-box }
  body { margin: 0; padding: 24px 16px 48px }
  main { width: min(100%, 530px); margin: auto; padding: clamp(18px, 5vw, 34px); background: white; border-radius: 20px; border: 1px solid #ecd3da }
  header p { color: #874052; margin: 0 0 3px }
  h1 { margin: 0 0 20px; font: 700 clamp(33px, 8vw, 48px)/1.05 Georgia, serif }
  form { margin-top: 24px; border-top: 1px solid #ecd3da; padding-top: 6px }
  label { display: block; margin: 14px 0 5px; font-weight: 650 }
  input:not([type=checkbox]), select, textarea, button { width: 100%; min-height: 46px; padding: 9px 11px; border: 1px solid #b9949e; border-radius: 9px; color: inherit; background: #fff; font: inherit }
  textarea { resize: vertical }
  input[type=file] { padding: 8px; max-width: 100% }
  :focus-visible { outline: 3px solid #9d3156; outline-offset: 2px }
  button { margin-top: 20px; background: #88334c; border-color: #88334c; color: #fff; font-weight: 700; cursor: pointer }
  button:disabled { opacity: .65; cursor: wait }
  output { display: block; margin: 14px 0 0; overflow-wrap: anywhere }
  output:empty { display: none }
  output[data-error=true] { color: #a02238 }
  a { color: #88334c }
  #thumbs { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px }
  #thumbs img { width: 66px; height: 66px; border-radius: 8px; object-fit: cover }
  small { display: block; margin-top: 5px }
  .editor-tabs { display: flex; gap: 8px; margin-bottom: 12px }
  .editor-tabs button { margin: 0; background: white; color: #88334c }
  .editor-tabs button[aria-pressed=true] { background: #88334c; color: white }
  #category-thumb { display: block; width: 75px; height: 75px; object-fit: cover; border-radius: 8px; margin: 6px 0 }
  #sign-out { width: auto; min-height: 44px; margin: 24px 0 0; background: white; color: #88334c }
  [hidden] { display: none !important }
</style>
</head>
<body><main>
<header><p>Vindhya Crochets</p><h1>Update my shop</h1></header>
<nav class="editor-tabs" id="editor-tabs" aria-label="Shop editing" hidden>
  <button type="button" id="product-tab" aria-pressed="true">Products</button>
  <button type="button" id="category-tab" aria-pressed="false">Categories</button>
</nav>
<section id="picker" hidden><label for="product">Choose what to update</label><select id="product"><option value="">Add a new product</option></select></section>
<output id="notice" role="status" aria-live="polite">Opening your shop…</output>
<form id="editor" hidden>
  <label for="name">Product name</label><input id="name" name="name" maxlength="100" required>
  <label for="category">Category</label><select id="category" name="category" required></select>
  <label for="description">Description</label><textarea id="description" name="description" rows="4" maxlength="1500" required></textarea>
  <label for="price">Price in ₹ <small>(optional)</small></label>
  <input id="price" name="price" type="number" inputmode="decimal" min="0" max="9999999.99" step="0.01">
  <label><input type="checkbox" id="sold-out"> Mark as sold out</label>
  <label for="photos">Photos</label><div id="thumbs" hidden></div>
  <input id="photos" type="file" accept="image/*" multiple aria-describedby="photo-help">
  <small id="photo-help">Choose up to four photos.</small>
  <div id="photo-settings" hidden>
    <label for="photo-mode">With the new photos</label>
    <select id="photo-mode"><option value="append">Keep the current photos too</option><option value="replace">Replace the current photos</option></select>
  </div>
  <button id="save">Save product</button>
  <output id="saved" role="status" aria-live="polite"></output>
</form>
<section id="category-picker" hidden>
  <label for="category-choice">Choose a category</label>
  <select id="category-choice"><option value="">Add a new category</option></select>
</section>
<form id="category-editor" hidden>
  <label for="category-name">Category name</label>
  <input id="category-name" name="name" maxlength="70" required>
  <label for="category-description">Short description <small>(optional)</small></label>
  <textarea id="category-description" name="description" rows="3" maxlength="350"></textarea>
  <label for="category-photo">Cover photo</label>
  <img id="category-thumb" alt="Current cover photo" hidden>
  <input id="category-photo" type="file" accept="image/*">
  <button id="save-category">Save category</button>
  <output id="category-saved" role="status" aria-live="polite"></output>
</form>
<button type="button" id="sign-out" hidden>Sign out</button>
</main>
<script>
  const get = (id) => document.getElementById(id);
  const picker = get('product');
  const form = get('editor');
  const photos = get('photos');
  const save = get('save');
  const categoryPicker = get('category-choice');
  const categoryForm = get('category-editor');
  const categoryPhoto = get('category-photo');
  const categorySave = get('save-category');
  let products = [];
  let categories = [];
  let mode = 'product';
  let busy = false;

  function status(id, message, error) {
    const output = get(id);
    output.dataset.error = String(Boolean(error));
    output.textContent = message;
  }

  async function request(path, options) {
    const response = await fetch(path, { ...options, cache: 'no-store' });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw Error(data.error || 'Something went wrong. Please try again.');
    return data;
  }

  function fillForm() {
    const product = products.find((item) => item.id === picker.value);
    form.reset();
    for (const id of ['name', 'category', 'description', 'price']) {
      get(id).value = product?.[id] ?? '';
    }
    get('sold-out').checked = product?.soldOut || false;
    photos.required = !product;
    get('photo-settings').hidden = true;
    const thumbs = get('thumbs');
    thumbs.hidden = !product?.images.length;
    thumbs.replaceChildren(...(product?.images ?? []).map((source) => {
      const image = document.createElement('img');
      image.src = source;
      image.alt = 'Current product photo';
      image.loading = 'lazy';
      return image;
    }));
    status('saved', '');
  }

  function fillCategory() {
    const category = categories.find((item) => item.id === categoryPicker.value);
    categoryForm.reset();
    get('category-name').value = category?.name ?? '';
    get('category-description').value = category?.description ?? '';
    categoryPhoto.required = !category;
    const thumb = get('category-thumb');
    thumb.hidden = !category;
    if (category) thumb.src = category.coverImage;
    status('category-saved', '');
  }

  function showMode(next) {
    mode = next;
    const categoryMode = mode === 'category';
    get('product-tab').setAttribute('aria-pressed', String(!categoryMode));
    get('category-tab').setAttribute('aria-pressed', String(categoryMode));
    get('picker').hidden = categoryMode;
    form.hidden = categoryMode;
    get('category-picker').hidden = !categoryMode;
    categoryForm.hidden = !categoryMode;
  }

  async function loadCatalog(selectedProduct = '', selectedCategory = '') {
    const catalog = await request('?catalog=1');
    products = catalog.products;
    categories = catalog.categories;
    picker.replaceChildren(new Option('Add a new product', ''),
      ...products.map((product) => new Option(product.name, product.id)));
    get('category').replaceChildren(new Option('Choose a category', ''),
      ...catalog.categories.map((category) => new Option(category.name, category.id)));
    categoryPicker.replaceChildren(new Option('Add a new category', ''),
      ...categories.map((category) => new Option(category.name, category.id)));
    picker.value = selectedProduct;
    categoryPicker.value = selectedCategory;
    fillForm();
    fillCategory();
    get('editor-tabs').hidden = false;
    get('sign-out').hidden = false;
    showMode(mode);
    status('notice', '');
  }

  async function compress(file) {
    let bitmap;
    try { bitmap = await createImageBitmap(file); }
    catch { throw Error('This photo could not be opened. Try a JPEG or PNG from your gallery.'); }
    try {
      const canvas = document.createElement('canvas');
      const scale = Math.min(1, 1400 / Math.max(bitmap.width, bitmap.height));
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const ctx = canvas.getContext('2d', { alpha: false });
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      for (const quality of [0.82, 0.65, 0.45]) {
        const jpeg = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));
        if (jpeg && jpeg.size <= 900000) return jpeg;
      }
      throw Error('One photo is too large. Try a smaller photo.');
    } finally {
      bitmap.close();
    }
  }

  get('product-tab').addEventListener('click', () => { if (!busy) showMode('product'); });
  get('category-tab').addEventListener('click', () => { if (!busy) showMode('category'); });
  picker.addEventListener('change', fillForm);
  categoryPicker.addEventListener('change', fillCategory);
  get('sign-out').addEventListener('click', async () => {
    if (busy) return;
    try {
      await request('?sign-out=1', { method: 'POST', headers: { 'X-Shop-Editor': '1' } });
      location.replace(location.pathname);
    } catch (error) {
      status('notice', error.message, true);
    }
  });

  categoryForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (busy) return;
    const existing = categories.find((category) => category.id === categoryPicker.value);
    const file = categoryPhoto.files[0];
    const data = new FormData(categoryForm);
    data.set('id', existing?.id ?? '');
    data.set('version', existing?.version ?? '');
    busy = true;
    categoryPicker.disabled = true;
    categorySave.disabled = true;
    categorySave.textContent = 'Saving…';
    status('category-saved', '');
    try {
      if (file) data.append('photos', await compress(file), 'category.jpg');
      const result = await request('?category=1', {
        method: 'POST', headers: { 'X-Shop-Editor': '1' }, body: data,
      });
      try { await loadCatalog(picker.value, result.id); }
      catch { status('notice', 'Saved. Reload this page before making another change.'); }
      status('category-saved', 'Saved ' + result.name + '. ');
      const link = document.createElement('a');
      link.href = '/categories/' + encodeURIComponent(result.id);
      link.textContent = 'View category';
      get('category-saved').append(link);
    } catch (error) {
      status('category-saved', error.message, true);
    } finally {
      busy = false;
      categoryPicker.disabled = false;
      categorySave.disabled = false;
      categorySave.textContent = 'Save category';
    }
  });
  photos.addEventListener('change', () => { get('photo-settings').hidden = !picker.value || !photos.files.length; });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (busy) return;
    const files = Array.from(photos.files);
    if (files.length > 4) {
      status('saved', 'Choose up to four photos.', true);
      return;
    }
    const existing = products.find((product) => product.id === picker.value);
    const data = new FormData(form);
    data.set('id', existing?.id ?? '');
    data.set('version', existing?.version ?? '');
    data.set('soldOut', get('sold-out').checked ? '1' : '0');
    data.set('photoMode', get('photo-mode').value);
    busy = true;
    picker.disabled = true;
    save.disabled = true;
    save.textContent = 'Saving…';
    status('saved', '');
    try {
      for (const file of files) data.append('photos', await compress(file), 'product.jpg');
      const result = await request(location.pathname, {
        method: 'POST', headers: { 'X-Shop-Editor': '1' }, body: data,
      });
      status('saved', 'Saved ' + result.name + '.');
      try { await loadCatalog(result.id); }
      catch { status('notice', 'Saved. Reload this page before making another change.'); }
      status('saved', 'Saved ' + result.name + '. ');
      const link = document.createElement('a');
      link.href = '/products/' + encodeURIComponent(result.id);
      link.textContent = 'View product';
      get('saved').append(link);
    } catch (error) {
      status('saved', error.message, true);
    } finally {
      save.disabled = false;
      picker.disabled = false;
      save.textContent = 'Save product';
      busy = false;
    }
  });

  (async () => {
    try {
      if (location.hash) {
        const key = location.hash.slice(1);
        history.replaceState(null, '', location.pathname + location.search);
        await request('?sign-in=1', {
          method: 'POST', headers: { 'X-Shop-Editor': '1', 'X-Shop-Editor-Key': key },
        });
      }
      await loadCatalog();
    } catch (error) {
      status('notice', error.message, true);
    }
  })();
</script>
</body></html>
`;

const lockedPage = String.raw`
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Private shop editor · Vindhya Crochets</title>
<style>
  body { margin: 0; padding: 28px 18px; background: #fff3f3; color: #492733; font: 17px/1.5 system-ui, sans-serif }
  main { max-width: 480px; margin: auto; padding: 24px; background: white; border: 1px solid #ecd3da; border-radius: 20px }
  h1 { margin-top: 0; line-height: 1.15; font-family: Georgia, serif }
</style>
</head>
<body><main><h1>Private shop editor</h1><p id="notice" role="status">Open your private link to sign in.</p></main>
<script>
  (async () => {
    if (!location.hash) return;
    const notice = document.getElementById('notice');
    const key = location.hash.slice(1);
    history.replaceState(null, '', location.pathname);
    notice.textContent = 'Opening your shop…';
    try {
      const response = await fetch('?sign-in=1', {
        method: 'POST',
        headers: { 'X-Shop-Editor': '1', 'X-Shop-Editor-Key': key },
        cache: 'no-store',
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw Error(data.error || 'Could not sign in. Open your private link and try again.');
      }
      location.reload();
    } catch (error) {
      notice.textContent = error.message;
    }
  })();
</script></body></html>
`;
