export type User = {
  id: string;
  email: string;
  password: string;
  isAdmin: boolean;
  purchasedCategories: string[];
};

export type Category = {
  id: string;
  name: string;
  locked: boolean;
};

export type AuthContextType = {
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
};
