import React, { useMemo } from "react";
import { usePostStore } from "../store/usePostStore";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import SortDropdown from "../components/SortDropdown";
import Pagination from "../components/Pagination";
import PostCard from "../components/PostCard";

export default function Dashboard({ onEdit }) {
  const { posts, searchTerm, filters, sortOrder, page, limit } = usePostStore();

  // apply search, filters, sort locally (memoized)
  const filtered = useMemo(() => {
    let list = posts.slice();

    // search (title + content)
    if (searchTerm && searchTerm.trim()) {
      const s = searchTerm.toLowerCase();
      list = list.filter((p) => (p.title + " " + (p.content || "")).toLowerCase().includes(s));
    }

    // filter by status
    if (filters.status && filters.status !== "all") {
      list = list.filter((p) => (p.status || "").toLowerCase() === filters.status.toLowerCase());
    }

    // filter by author (exact or partial)
    if (filters.author && filters.author.trim()) {
      const a = filters.author.toLowerCase();
      list = list.filter((p) => (p.author || "").toLowerCase().includes(a));
    }

    // sort
    if (sortOrder === "newest") {
      list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortOrder === "oldest") {
      list.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else if (sortOrder === "az") {
      list.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
    } else if (sortOrder === "za") {
      list.sort((a, b) => (b.title || "").localeCompare(a.title || ""));
    }

    return list;
  }, [posts, searchTerm, filters, sortOrder]);

  // pagination
  const start = (page - 1) * limit;
  const paged = filtered.slice(start, start + limit);
  const totalPages = Math.max(1, Math.ceil(filtered.length / limit));

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <div className="flex justify-between items-center">
      <h1 class="text-3xl font-bold mb-6 text-gray-800">Blog Dashboard</h1>
      </div>

      <SearchBar />
      <div className="flex gap-3 items-center">
        <FilterBar />
        <SortDropdown />
      </div>

      {paged.length === 0 ? (
        <div className="text-gray-500 mt-4">No posts found.</div>
      ) : (
        <div className="space-y-3 mt-2">
          {paged.map((p) => (
            <PostCard key={p.id} post={p} onEdit={() => onEdit(p.id)} />
          ))}
        </div>
      )}

      <Pagination totalPages={totalPages} />
    </div>
  );
}
