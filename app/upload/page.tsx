'use client';

import { useState } from 'react';
import Header from '../components/Header';
import { useRouter } from 'next/navigation';
import { getCurrentUser } from '../lib/auth';

export default function UploadPage() {
  const router = useRouter();
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [formData, setFormData] = useState({
    type: 'video' as 'video' | 'seminar' | 'post',
    title: '',
    description: '',
    content: '',
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);

    try {
      const user = getCurrentUser();
      let videoUrl = '';

      if (selectedFile) {
        const uploadUrlResponse = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fileName: selectedFile.name,
            fileType: selectedFile.type,
          }),
        });

        const { uploadUrl, publicUrl } = await uploadUrlResponse.json();

        const uploadResponse = await fetch(uploadUrl, {
          method: 'PUT',
          body: selectedFile,
          headers: {
            'Content-Type': selectedFile.type,
          },
        });

        if (!uploadResponse.ok) throw new Error('Upload failed');
        
        videoUrl = publicUrl;
        setUploadProgress(100);
      }

      const postResponse = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          userName: user.name,
          userAvatar: user.avatar,
          ...formData,
          videoUrl: videoUrl || undefined,
        }),
      });

      if (!postResponse.ok) throw new Error('Failed to create post');

      router.push('/');
    } catch (error) {
      console.error('Upload error:', error);
      alert('Failed to upload. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Header />

      <main className="max-w-3xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-transparent bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 bg-clip-text mb-3">Create New Post</h1>
          <p className="text-white/90 text-lg">Share your amazing content with the world</p>
        </div>

        <form onSubmit={handleSubmit} className="glass rounded-3xl shadow-2xl p-8 space-y-6 animate-slide-up">
          <div>
            <label className="block text-base font-bold text-gray-800 mb-3">
              📋 Content Type
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
              className="w-full px-5 py-4 border-2 border-purple-200 rounded-2xl focus:ring-4 focus:ring-purple-300 focus:border-purple-500 bg-white/80 text-gray-900 font-medium transition-all"
              required
            >
              <option value="video">🎥 Video</option>
              <option value="seminar">🎓 Seminar</option>
              <option value="post">📝 Post</option>
            </select>
          </div>

          <div>
            <label className="block text-base font-bold text-gray-800 mb-3">
              ✨ Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-5 py-4 border-2 border-purple-200 rounded-2xl focus:ring-4 focus:ring-purple-300 focus:border-purple-500 bg-white/80 text-gray-900 font-medium transition-all placeholder-gray-400"
              placeholder="Enter an amazing title..."
              required
            />
          </div>

          <div>
            <label className="block text-base font-bold text-gray-800 mb-3">
              📝 Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-5 py-4 border-2 border-purple-200 rounded-2xl focus:ring-4 focus:ring-purple-300 focus:border-purple-500 bg-white/80 text-gray-900 font-medium transition-all placeholder-gray-400"
              rows={3}
              placeholder="Add an engaging description..."
            />
          </div>

          {formData.type === 'post' && (
            <div>
              <label className="block text-base font-bold text-gray-800 mb-3">
                💭 Content
              </label>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full px-5 py-4 border-2 border-purple-200 rounded-2xl focus:ring-4 focus:ring-purple-300 focus:border-purple-500 bg-white/80 text-gray-900 font-medium transition-all placeholder-gray-400"
                rows={6}
                placeholder="Write your amazing content here..."
              />
            </div>
          )}

          {(formData.type === 'video' || formData.type === 'seminar') && (
            <div>
              <label className="block text-base font-bold text-gray-800 mb-3">
                🎬 Upload Video
              </label>
              <div className="relative">
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleFileSelect}
                  className="w-full px-5 py-4 border-2 border-dashed border-purple-300 rounded-2xl bg-purple-50/50 file:mr-4 file:py-2 file:px-6 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-gradient-to-r file:from-purple-600 file:to-violet-600 file:text-white hover:file:shadow-lg file:cursor-pointer transition-all"
                />
              </div>
              {selectedFile && (
                <div className="mt-3 p-4 bg-gradient-to-r from-purple-50 to-violet-50 rounded-2xl border border-purple-200">
                  <p className="text-sm font-bold text-gray-700">
                    ✅ Selected: <span className="text-purple-600">{selectedFile.name}</span>
                  </p>
                </div>
              )}
            </div>
          )}

          {uploading && (
            <div className="w-full bg-purple-100 rounded-full h-3 overflow-hidden shadow-inner">
              <div
                className="bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 h-3 rounded-full transition-all duration-300 shadow-lg"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          )}

          <div className="flex space-x-4 pt-4">
            <button
              type="submit"
              disabled={uploading}
              className="flex-1 bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 text-white py-4 px-8 rounded-2xl hover:shadow-2xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all font-bold text-lg"
            >
              {uploading ? '⏳ Uploading...' : '🚀 Post Now'}
            </button>
            <button
              type="button"
              onClick={() => router.push('/')}
              className="px-8 py-4 border-2 border-purple-300 rounded-2xl hover:bg-white/80 hover:shadow-lg transition-all font-bold text-gray-700"
            >
              Cancel
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
