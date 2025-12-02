import React from "react";
import { usePostStore } from "../store/usePostStore";

export default function FilterBar() {
  const filters = usePostStore((s) => s.filters);
  const setFilter = usePostStore((s) => s.setFilter);

  return (
    <div className="flex gap-3 items-center">
      <select value={filters.status} onChange={(e) => setFilter("status", e.target.value)} className="px-3 py-2 border rounded">
        <option value="all">All</option>
        <option value="draft">Draft</option>
        <option value="published">Published</option>
      </select>

      <input
        value={filters.author}
        onChange={(e) => setFilter("author", e.target.value)}
        placeholder="Filter by author"
        className="px-3 py-2 border rounded"
      />
    </div>
  );
}
