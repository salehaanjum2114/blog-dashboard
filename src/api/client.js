export async function api() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");

    if (!res.ok) throw new Error("API Error");

    return await res.json();
  } catch (error) {
    console.error("Failed to load posts:", error);
    return [];
  }
}
