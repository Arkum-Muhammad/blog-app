import React from 'react';

export default function PostList({ posts }) {
  if (!posts.length) return <p>No posts yet.</p>;
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {posts.map(p => (
        <li key={p.id} style={{ marginBottom: '1rem' }}>
          <h3 style={{ margin: 0 }}>{p.title}</h3>
          <small>{new Date(p.created_at).toLocaleString()}</small>
          <p>{p.body}</p>
        </li>
      ))}
    </ul>
  );
}
