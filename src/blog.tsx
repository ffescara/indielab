import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import BlogPage from './BlogPage';
import PostPage from './PostPage';
import './index.css';

const root = document.getElementById('root')!;
const slug = root.dataset.post;

createRoot(root).render(<StrictMode>{slug ? <PostPage slug={slug} /> : <BlogPage />}</StrictMode>);
