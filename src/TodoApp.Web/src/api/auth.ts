interface MockUser {
  id: string;
  name: string;
  email: string;
  password: string;
}

interface AuthResponse {
  user: { id: string; name: string; email: string };
  token: string;
}

const USERS_KEY = 'todoapp_users';
const TOKEN_KEY = 'todoapp_token';

function getUsers(): MockUser[] {
  const stored = localStorage.getItem(USERS_KEY);
  return stored ? JSON.parse(stored) : [];
}

function saveUsers(users: MockUser[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function generateToken(user: MockUser): string {
  return btoa(JSON.stringify({ id: user.id, email: user.email, exp: Date.now() + 86400000 }));
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const authApi = {
  signIn: async (email: string, password: string): Promise<AuthResponse> => {
    await delay(800);
    const users = getUsers();
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) {
      throw new Error('Invalid email or password');
    }
    const token = generateToken(user);
    localStorage.setItem(TOKEN_KEY, token);
    return {
      user: { id: user.id, name: user.name, email: user.email },
      token,
    };
  },

  signUp: async (name: string, email: string, password: string): Promise<AuthResponse> => {
    await delay(800);
    const users = getUsers();
    if (users.some((u) => u.email === email)) {
      throw new Error('Email already registered');
    }
    const newUser: MockUser = {
      id: crypto.randomUUID(),
      name,
      email,
      password,
    };
    users.push(newUser);
    saveUsers(users);
    const token = generateToken(newUser);
    localStorage.setItem(TOKEN_KEY, token);
    return {
      user: { id: newUser.id, name: newUser.name, email: newUser.email },
      token,
    };
  },

  forgotPassword: async (email: string): Promise<{ message: string }> => {
    await delay(800);
    const users = getUsers();
    const user = users.find((u) => u.email === email);
    if (!user) {
      throw new Error('No account found with this email');
    }
    return { message: 'Reset link sent to your email' };
  },

  resetPassword: async (_token: string, newPassword: string): Promise<{ message: string }> => {
    await delay(800);
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      throw new Error('Invalid or expired token');
    }
    try {
      const decoded = JSON.parse(atob(token)) as { email: string };
      const users = getUsers();
      const userIndex = users.findIndex((u) => u.email === decoded.email);
      if (userIndex === -1) {
        throw new Error('User not found');
      }
      users[userIndex]!.password = newPassword;
      saveUsers(users);
      return { message: 'Password reset successful' };
    } catch {
      throw new Error('Invalid or expired token');
    }
  },

  signOut: async (): Promise<void> => {
    await delay(300);
    localStorage.removeItem(TOKEN_KEY);
  },

  getCurrentUser: async (): Promise<{ id: string; name: string; email: string } | null> => {
    await delay(300);
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return null;
    try {
      const decoded = JSON.parse(atob(token)) as { id: string; email: string; exp: number };
      if (decoded.exp < Date.now()) {
        localStorage.removeItem(TOKEN_KEY);
        return null;
      }
      const users = getUsers();
      const user = users.find((u) => u.id === decoded.id);
      if (!user) return null;
      return { id: user.id, name: user.name, email: user.email };
    } catch {
      localStorage.removeItem(TOKEN_KEY);
      return null;
    }
  },
};
