import React from "react";
import { usePostStore } from "../store/usePostStore";

export default function SortDropdown() {
  const sortOrder = usePostStore((s) => s.sortOrder);
  const setSortOrder = usePostStore((s) => s.setSortOrder);

  return (
    <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className="px-3 py-2 border rounded">
      <option value="newest">Newest First</option>
      <option value="oldest">Oldest First</option>
      <option value="az">Title A–Z</option>
      <option value="za">Title Z–A</option>
    </select>
  );
}
