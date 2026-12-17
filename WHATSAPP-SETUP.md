# Set up catalog updates from WhatsApp

## Deploy the database and app

1. Create a Supabase project and run [supabase/catalog.sql](supabase/catalog.sql) in its SQL Editor. The current catalog still comes from the website's original data. The database stores changes to existing products and new listings. The public photo bucket serves only the images uploaded for the storefront. Catalog writes and chat receipts are server-side.
2. Add the variables below to the site's hosting environment. Keep all credentials in the hosting provider's secret settings. Set the database variables together, after applying the SQL. Use a separate Supabase project for preview testing if the live catalog is already in use.
3. Deploy the branch. The storefront reads its latest catalog on request. The customer enquiry WhatsApp number stays as configured in the existing site.

| Variable | Value |
| --- | --- |
| SUPABASE_URL | Supabase project URL, such as https://PROJECT.supabase.co |
| SUPABASE_SECRET_KEY | Server-side Supabase secret key beginning with sb_secret_ |
| WHATSAPP_APP_SECRET | Meta app secret from App settings → Basic |
| WHATSAPP_VERIFY_TOKEN | A random secret you create for webhook verification |
| WHATSAPP_PHONE_NUMBER_ID | Meta Cloud API sender phone number ID, distinct from the phone number itself |
| WHATSAPP_ACCESS_TOKEN | Meta token with access to send messages and retrieve media for that business number. Use the test token for initial testing and a configured system-user token for production. |
| WHATSAPP_GRAPH_VERSION | The version from the working API Setup example in your Meta dashboard, including the leading v |
| WHATSAPP_ADMIN_NUMBERS | Comma-separated approved WhatsApp sender numbers in international format. Confirm the owner's number before enabling access. |

## Connect Meta

1. In [Meta for Developers](https://developers.facebook.com/apps/), create an app with the WhatsApp use case. Use the test sender and add your own account as a test recipient first. Test messages use the sender shown in the dashboard.
2. In WhatsApp Configuration, set the callback URL to your deployment URL plus /api/whatsapp/catalog and enter the same webhook verification token as above. Subscribe the app to the business account's messages webhook field.
3. Message the test sender and check the flows below. For production, register a business sender number, authorize a system-user access token for that sender, and update the hosting variables. The owner continues using her usual WhatsApp account.

## Phone workflow

| To do this | Send this |
| --- | --- |
| Add a product | Send one photo with the caption “New Pink Tote, ₹850. Cotton yarn, made to order.” Price is optional. The bot asks for the category if it cannot infer it. |
| Add a second photo | Send the photo with “Add photo to Pink Tote” as the caption. |
| Replace the gallery | Send a photo with “Replace photos for Pink Tote” as the caption. |
| Edit the price | “Change Pink Tote to ₹950” |
| Edit the description | “Change description for Pink Tote to Lined with cotton fabric.” |
| Rename a product | “Rename Pink Tote to Pink Flower Tote” |
| Change availability | “Mark Pink Flower Tote sold out” or “Mark Pink Flower Tote available” |
| Cancel an unfinished new listing | “Cancel” |

Use one photo per message. Photos can be JPEG or PNG up to 5 MB. The bot replies with the product URL when it publishes. If two listings match, it shows both names so the owner can repeat the change with an exact name or ID. Use “Help” for example messages. The text parser supports these English patterns and requires no GPT account or AI API key.

## Verify before handing it over

- From an approved number, create a product with a photo. Check the product URL, category listing and photo.
- On an existing product, change the description and price. Confirm the live page reflects both changes.
- Mark a listing sold out, verify the front end, then mark it available.
- Send a message from an unapproved test account and verify it cannot change the catalog.
- Confirm the customer enquiry button still opens the usual WhatsApp chat.
