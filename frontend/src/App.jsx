import React, { useEffect, useState } from 'react';
import { fetchPosts, createPost } from './api.js';
import PostList from './components/PostList.jsx';
import NewPostForm from './components/NewPostForm.jsx';

export default function App() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState('');

  async function load() {
    try {
      const data = await fetchPosts();
      setPosts(data);
    } catch (e) {
      setError(e.message);
    }
  }

  async function submitPost(values) {
    try {
      const newPost = await createPost(values);
      setPosts(prev => [newPost, ...prev]);
    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div style={{ maxWidth: 720, margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h1>Simple Blog</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <NewPostForm onSubmit={submitPost} />
      <PostList posts={posts} />
    </div>
  );
}
