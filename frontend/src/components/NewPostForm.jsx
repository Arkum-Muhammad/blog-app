import React, { useState } from 'react';

export default function NewPostForm({ onSubmit }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    await onSubmit({ title, body });
    setTitle('');
    setBody('');
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Title"
        style={{ display: 'block', width: '100%', marginBottom: '0.5rem' }}
      />
      <textarea
        value={body}
        onChange={e => setBody(e.target.value)}
        placeholder="Body"
        style={{ display: 'block', width: '100%', height: '6rem', marginBottom: '0.5rem' }}
      />
      <button type="submit">Publish</button>
    </form>
  );
}
