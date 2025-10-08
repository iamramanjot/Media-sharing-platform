// Simple in-memory database for demo purposes
// In production, connect to PostgreSQL via OSC

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: Date;
}

export interface Post {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  type: 'video' | 'seminar' | 'post';
  title: string;
  description: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  content?: string;
  createdAt: Date;
  likes: number;
}

class Database {
  private users: Map<string, User> = new Map();
  private posts: Map<string, Post> = new Map();
  
  constructor() {
    // Add demo user
    const demoUser: User = {
      id: '1',
      name: 'Demo User',
      email: 'demo@eyevinn.se',
      createdAt: new Date(),
    };
    this.users.set(demoUser.id, demoUser);

    // Add demo video post - Big Buck Bunny
    const demoPost: Post = {
      id: 'demo1',
      userId: '1',
      userName: 'Demo User',
      type: 'video',
      title: 'Big Buck Bunny - Demo Video',
      description: 'A classic open-source animated short film. Perfect for testing video playback!',
      videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      createdAt: new Date(Date.now() - 3600000), // 1 hour ago
      likes: 5,
    };
    this.posts.set(demoPost.id, demoPost);
  }

  // User methods
  getUser(id: string): User | undefined {
    return this.users.get(id);
  }

  getUserByEmail(email: string): User | undefined {
    return Array.from(this.users.values()).find(u => u.email === email);
  }

  createUser(user: Omit<User, 'id' | 'createdAt'>): User {
    const newUser: User = {
      ...user,
      id: Math.random().toString(36).substring(7),
      createdAt: new Date(),
    };
    this.users.set(newUser.id, newUser);
    return newUser;
  }

  // Post methods
  getAllPosts(): Post[] {
    return Array.from(this.posts.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  getPost(id: string): Post | undefined {
    return this.posts.get(id);
  }

  createPost(post: Omit<Post, 'id' | 'createdAt' | 'likes'>): Post {
    const newPost: Post = {
      ...post,
      id: Math.random().toString(36).substring(7),
      createdAt: new Date(),
      likes: 0,
    };
    this.posts.set(newPost.id, newPost);
    return newPost;
  }

  likePost(id: string): Post | undefined {
    const post = this.posts.get(id);
    if (post) {
      post.likes++;
      this.posts.set(id, post);
    }
    return post;
  }
}

export const db = new Database();
