import React, { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Editor from "./pages/Editor";

export default function App() {
  // lightweight view router
  const [view, setView] = useState("dashboard"); // 'dashboard' | 'editor'
  const [editId, setEditId] = useState(null);

  const goToAdd = () => {
    setEditId(null);
    setView("editor");
  };

  const goToEdit = (id) => {
    setEditId(id);
    setView("editor");
  };

  const goToDashboard = () => {
    setEditId(null);
    setView("dashboard");
  };

  return (
    <div>
      <header className="bg-white shadow-sm">
        <div className="container flex items-center justify-between">
        <h1 class="text-5xl font-bold mb-6 text-blue-500">Blog Dashboard</h1>
          <div>
            <button
              onClick={goToAdd}
              className="px-3 py-2 bg-blue-600 text-white rounded"
            >
              + Add Blog
            </button>
          </div>
        </div>
      </header>

      <main className="container mt-6">
        {view === "dashboard" && (
          <Dashboard onEdit={goToEdit} onAdd={goToAdd} />
        )}
        {view === "editor" && (
          <Editor postId={editId} onCancel={goToDashboard} onSaved={goToDashboard} />
        )}
      </main>
    </div>
  );
}
