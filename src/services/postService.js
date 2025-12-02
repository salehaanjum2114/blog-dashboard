import { api } from "../api/client";

export const getPosts = async (params) =>
  api("/posts?" + new URLSearchParams(params));

export const getPostById = async (id) => api(`/posts/${id}`);

export const addPost = async (post) =>
  api("/posts", {
    method: "POST",
    body: JSON.stringify(post),
  });

export const updatePost = async (id, post) =>
  api(`/posts/${id}`, {
    method: "PUT",
    body: JSON.stringify(post),
  });

export const deletePost = async (id) =>
  api(`/posts/${id}`, {
    method: "DELETE",
  });
