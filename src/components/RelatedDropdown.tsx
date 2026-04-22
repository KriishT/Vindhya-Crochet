"use client";

import { useRouter } from "next/navigation";

interface RelatedItem {
  id: string;
  name: string;
}

interface Props {
  currentId: string;
  currentName: string;
  related: RelatedItem[];
}

export default function RelatedDropdown({ currentId, currentName, related }: Props) {
  const router = useRouter();

  return (
    <select
      className="related-dropdown"
      defaultValue={currentId}
      onChange={(e) => router.push(`/products/${e.target.value}`)}
      aria-label="Browse related products"
    >
      <option value={currentId}>{currentName} (current)</option>
      {related.map((r) => (
        <option key={r.id} value={r.id}>
          {r.name}
        </option>
      ))}
    </select>
  );
}
