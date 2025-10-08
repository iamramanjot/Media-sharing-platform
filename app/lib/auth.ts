// Simple authentication for demo
// In production, use proper authentication (OAuth, JWT, etc.)

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export function getCurrentUser(): AuthUser {
  // For demo, return a default user
  // In production, check cookies/session/JWT
  return {
    id: '1',
    name: 'Demo User',
    email: 'demo@eyevinn.se',
  };
}
