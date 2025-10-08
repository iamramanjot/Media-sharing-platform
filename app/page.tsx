'use client';

import { useEffect, useState } from 'react';
import Header from './components/Header';
import PostCard from './components/PostCard';
import { Post } from './lib/db';

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch('/api/posts');
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error('Failed to fetch posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (postId: string) => {
    try {
      const response = await fetch(`/api/posts/${postId}/like`, {
        method: 'POST',
      });
      const updatedPost = await response.json();
      setPosts(posts.map(p => p.id === postId ? updatedPost : p));
    } catch (error) {
      console.error('Failed to like post:', error);
    }
  };

  return (
    <div className="min-h-screen">
      <Header />

      <main className="max-w-4xl mx-auto px-6 py-8">
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block relative">
              <div className="animate-spin rounded-full h-20 w-20 border-4 border-white/30 border-t-white"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 via-violet-600 to-indigo-600 rounded-full animate-pulse"></div>
              </div>
            </div>
            <p className="mt-6 text-white text-xl font-bold">Loading amazing content...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-24 glass rounded-3xl shadow-2xl animate-slide-up">
            <div className="text-8xl mb-6 animate-bounce">📹</div>
            <h2 className="text-4xl font-extrabold text-transparent bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 bg-clip-text mb-4">
              No Posts Yet
            </h2>
            <p className="text-gray-700 text-lg mb-8 max-w-md mx-auto">
              Be the first to share something amazing with the community!
            </p>
            <a
              href="/upload"
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all"
            >
              <span className="text-2xl">+</span>
              <span>Upload Your First Video</span>
            </a>
          </div>
        ) : (
          <div className="space-y-8">
            {posts.map((post, index) => (
              <div
                key={post.id}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <PostCard post={post} onLike={handleLike} />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
