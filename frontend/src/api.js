const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export async function fetchPosts() {
  const res = await fetch(`${API_URL}/api/posts`);
  if (!res.ok) throw new Error('Failed to fetch posts');
  return res.json();
}

export async function createPost({ title, body }) {
  const res = await fetch(`${API_URL}/api/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, body })
  });
  if (!res.ok) throw new Error('Failed to create post');
  return res.json();
}
