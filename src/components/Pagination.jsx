import React from "react";
import { usePostStore } from "../store/usePostStore";

export default function Pagination({ totalPages }) {
  const page = usePostStore((s) => s.page);
  const setPage = usePostStore((s) => s.setPage);

  return (
    <div className="flex gap-3 items-center mt-4">
      <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className="px-3 py-1 border rounded disabled:opacity-50">
        Prev
      </button>
      <span>Page {page} of {totalPages}</span>
      <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page >= totalPages} className="px-3 py-1 border rounded disabled:opacity-50">
        Next
      </button>
    </div>
  );
}
