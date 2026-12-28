import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type User = {
  name: string;
  email: string;
};

type StoredUser = User & { password: string };

type AuthContextType = {
  user: User | null;
  register: (name: string, email: string, password: string) => string | null;
  login: (email: string, password: string) => string | null;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);
const USERS_KEY = "goodsell-users";
const CURRENT_USER_KEY = "goodsell-current-user";

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() =>
    readStorage<User | null>(CURRENT_USER_KEY, null)
  );

  useEffect(() => {
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(CURRENT_USER_KEY);
    }
  }, [user]);

  function register(
    name: string,
    email: string,
    password: string
  ): string | null {
    const cleanEmail = email.trim().toLowerCase();
    const users = readStorage<StoredUser[]>(USERS_KEY, []);

    if (users.some((u) => u.email === cleanEmail)) {
      return "An account with this email already exists.";
    }

    const newUser: StoredUser = {
      name: name.trim(),
      email: cleanEmail,
      password,
    };

    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    setUser({ name: newUser.name, email: newUser.email });
    return null;
  }

  function login(email: string, password: string): string | null {
    const cleanEmail = email.trim().toLowerCase();
    const users = readStorage<StoredUser[]>(USERS_KEY, []);
    const found = users.find(
      (u) => u.email === cleanEmail && u.password === password
    );

    if (!found) {
      return "Invalid email or password.";
    }

    setUser({ name: found.name, email: found.email });
    return null;
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext)!;
}