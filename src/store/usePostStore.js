import { create } from "zustand";

/*
  Zustand store with localStorage persistence.
  Stores posts and provides fetch/add/update/delete actions that
  operate locally (no backend). This makes Add/Edit/Delete instantly visible.
*/

const STORAGE_KEY = "blog_dashboard_posts_v1";

const initialPosts = [
  { id: 1, title: "Understanding React Hooks", author: "Saleha", content: "React Hooks simplify state and lifecycle logic…", status: "published", createdAt: "2024-01-10" },
  { id: 2, title: "Getting Started with Zustand", author: "Ayaan", content: "Zustand makes global state simple and scalable…", status: "draft", createdAt: "2024-01-12" },
  { id: 3, title: "TailwindCSS Beginner Guide", author: "Arjun", content: "Utility-first CSS framework for quick UI building…", status: "published", createdAt: "2024-01-15" }
];

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialPosts;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return initialPosts;
    return parsed;
  } catch {
    return initialPosts;
  }
}

function saveToStorage(posts) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  } catch {}
}

export const usePostStore = create((set, get) => ({
  // state
  posts: loadFromStorage(),
  isLoading: false,
  error: null,

  // UI state
  filters: { status: "all", author: "" },
  searchTerm: "",
  sortOrder: "newest", // newest|oldest|az|za
  page: 1,
  limit: 10,

  // actions
  // fetchPosts is not calling backend; it simply applies filter/search/sort/pagination
  fetchPosts: () => {
    // kept for API-like parity — actual filtering done in selector hooks/components
    set({ isLoading: false, error: null });
  },

  addPost: (post) => {
    set((state) => {
      const newPost = {
        id: Date.now(),
        title: post.title || "Untitled",
        author: post.author || "Unknown",
        content: post.content || "",
        status: post.status || "draft",
        createdAt: new Date().toISOString()
      };
      const posts = [newPost, ...state.posts];
      saveToStorage(posts);
      return { posts };
    });
  },

  updatePost: (id, updates) => {
    set((state) => {
      const posts = state.posts.map((p) => (p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p));
      saveToStorage(posts);
      return { posts };
    });
  },

  deletePost: (id) => {
    set((state) => {
      const posts = state.posts.filter((p) => p.id !== id);
      saveToStorage(posts);
      return { posts };
    });
  },

  // setters for UI state
  setFilter: (field, value) => set((s) => ({ filters: { ...s.filters, [field]: value }, page: 1 })),
  setSearchTerm: (v) => set({ searchTerm: v, page: 1 }),
  setSortOrder: (v) => set({ sortOrder: v }),
  setPage: (p) => set({ page: p }),
}));
