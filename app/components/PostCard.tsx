'use client';

import { Post } from '@/app/lib/db';
import { formatDistanceToNow } from 'date-fns';
import { useState } from 'react';

interface PostCardProps {
  post: Post;
  onLike: (postId: string) => void;
}

export default function PostCard({ post, onLike }: PostCardProps) {
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    if (!liked) {
      onLike(post.id);
      setLiked(true);
    }
  };

  const getBadgeColors = (type: string) => {
    switch (type) {
      case 'video':
        return 'bg-gradient-to-r from-purple-500 to-pink-500';
      case 'seminar':
        return 'bg-gradient-to-r from-blue-500 to-cyan-500';
      default:
        return 'bg-gradient-to-r from-orange-500 to-red-500';
    }
  };

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1 animate-slide-up">
      {/* User Info Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-purple-50 to-violet-50">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-600 via-violet-600 to-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
            D
          </div>
          <div>
            <p className="font-bold text-gray-900">Demo User</p>
            <p className="text-xs text-gray-500">{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</p>
          </div>
        </div>
        <span className={`px-4 py-2 text-xs font-bold rounded-2xl ${getBadgeColors(post.type)} text-white shadow-lg uppercase tracking-wider`}>
          {post.type}
        </span>
      </div>

      {/* Video Player */}
      {post.videoUrl && (
        <div className="relative bg-gradient-to-br from-gray-900 to-black">
          <video
            controls
            className="w-full"
            style={{ maxHeight: '600px', objectFit: 'contain' }}
            poster={post.thumbnailUrl}
          >
            <source src={post.videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      )}

      {/* Content Section */}
      <div className="px-6 py-5 bg-gradient-to-br from-white to-purple-50/30">
        {/* Title */}
        <h3 className="text-2xl font-extrabold text-transparent bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 bg-clip-text mb-3">{post.title}</h3>

        {/* Description */}
        {post.description && (
          <p className="text-gray-800 text-base mb-4 leading-relaxed">{post.description}</p>
        )}

        {/* Text Content */}
        {post.content && (
          <p className="text-gray-700 text-base leading-relaxed">{post.content}</p>
        )}
      </div>

      {/* Actions Bar */}
      <div className="flex items-center px-6 py-4 bg-gradient-to-r from-purple-50/50 to-violet-50/50 border-t border-purple-100">
        <button
          onClick={handleLike}
          className="flex items-center space-x-2 mr-8 group transform hover:scale-110 transition-all"
        >
          <div className={`p-2 rounded-xl ${liked ? 'bg-red-100' : 'bg-white group-hover:bg-red-50'} transition-all shadow-md`}>
            <svg
              className={`w-6 h-6 transition-all ${liked ? 'text-red-500 fill-red-500' : 'text-gray-500 group-hover:text-red-500'}`}
              fill={liked ? 'currentColor' : 'none'}
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <span className={`text-base font-bold ${liked ? 'text-red-500' : 'text-gray-700'}`}>
            {post.likes}
          </span>
        </button>

        <button className="flex items-center space-x-2 mr-8 group transform hover:scale-110 transition-all">
          <div className="p-2 rounded-xl bg-white group-hover:bg-blue-50 transition-all shadow-md">
            <svg className="w-6 h-6 text-gray-500 group-hover:text-blue-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <span className="text-base font-bold text-gray-700 group-hover:text-blue-600 transition-colors">Comment</span>
        </button>

        <button className="flex items-center space-x-2 ml-auto group transform hover:scale-110 transition-all">
          <div className="p-2 rounded-xl bg-white group-hover:bg-green-50 transition-all shadow-md">
            <svg className="w-6 h-6 text-gray-500 group-hover:text-green-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </div>
          <span className="text-base font-bold text-gray-700 group-hover:text-green-600 transition-colors">Share</span>
        </button>
      </div>
    </div>
  );
}
