import React, { useEffect, useState } from "react";
import { usePostStore } from "../store/usePostStore";

export default function Editor({ postId, onCancel, onSaved }) {
  const { posts, addPost, updatePost } = usePostStore();
  const isEdit = !!postId;

  const [form, setForm] = useState({ title: "", author: "", content: "", status: "draft" });
  const [error, setError] = useState("");

  useEffect(() => {
    if (isEdit) {
      const post = posts.find((p) => p.id === postId);
      if (post) setForm({ title: post.title || "", author: post.author || "", content: post.content || "", status: post.status || "draft" });
    } else {
      setForm({ title: "", author: "", content: "", status: "draft" });
    }
  }, [isEdit, postId, posts]);

  function onChange(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.title.trim()) return setError("Title is required");
    if (!form.author.trim()) return setError("Author is required");

    if (isEdit) {
      updatePost(postId, form);
    } else {
      addPost(form);
    }

    onSaved && onSaved();
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-4 rounded border">
      <h3 className="text-lg font-medium mb-3">{isEdit ? "Edit Post" : "Add Post"}</h3>

      {error && <div className="text-red-600 mb-2">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-sm">Title</label>
          <input name="title" value={form.title} onChange={onChange} className="w-full border rounded px-2 py-1" />
        </div>

        <div>
          <label className="block text-sm">Author</label>
          <input name="author" value={form.author} onChange={onChange} className="w-full border rounded px-2 py-1" />
        </div>

        <div>
          <label className="block text-sm">Content</label>
          <textarea name="content" value={form.content} onChange={onChange} rows={8} className="w-full border rounded px-2 py-1" />
        </div>

        <div>
          <label className="block text-sm">Status</label>
          <select name="status" value={form.status} onChange={onChange} className="border rounded px-2 py-1">
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>

        <div className="flex gap-2">
          <button type="submit" className="px-3 py-1 bg-green-600 text-white rounded">Save</button>
          <button type="button" onClick={onCancel} className="px-3 py-1 border rounded">Cancel</button>
        </div>
      </form>
    </div>
  );
}
