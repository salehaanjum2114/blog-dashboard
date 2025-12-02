import React from "react";
import { usePostStore } from "../store/usePostStore";

export default function SearchBar() {
  const searchTerm = usePostStore((s) => s.searchTerm);
  const setSearchTerm = usePostStore((s) => s.setSearchTerm);

  return (
    <input
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      placeholder="Search posts..."
      className="w-full px-3 py-2 border rounded"
    />
  );
}
