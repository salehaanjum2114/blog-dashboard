import React from "react";
import { usePostStore } from "../store/usePostStore";

export default function PostCard({ post, onEdit }) {
  const deletePost = usePostStore((s) => s.deletePost);

  return (
    <div className="bg-white border p-3 rounded flex justify-between items-start">
      <div>
        <div className="text-lg font-semibold">{post.title}</div>
        <div className="text-sm text-gray-500">By {post.author} • {new Date(post.createdAt).toLocaleDateString()}</div>
        <div className="mt-2 text-sm text-gray-700 line-clamp-3">{post.content}</div>
        <div className="text-xs mt-2">Status: <span className={post.status === "published" ? "text-green-600" : "text-gray-600"}>{post.status}</span></div>
      </div>

      <div className="flex flex-col gap-2">
        <button onClick={onEdit} className="px-3 py-1 bg-slate-800 text-white rounded text-sm">Edit</button>
        <button onClick={() => { if (confirm("Delete this post?")) deletePost(post.id);} } className="px-3 py-1 border text-sm text-red-600 rounded">Delete</button>
      </div>
    </div>
  );
}
