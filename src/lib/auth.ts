export type UserRole = "admin" | "student";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

export const mockAuthUsers: AuthUser[] = [
  {
    id: "admin-veras",
    name: "Francisca Veras",
    email: "admin@vfit.app",
    role: "admin",
  },
  {
    id: "student-juliana",
    name: "Juliana Alves",
    email: "juliana@vfit.app",
    role: "student",
  },
];

export function getRedirectPathByRole(role: UserRole) {
  return role === "admin" ? "/admin" : "/app";
}
