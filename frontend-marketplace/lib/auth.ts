import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
export type SessionUser = {
  id: number;
  nombre: string;
  email: string;
  role: "ADMIN" | "CUSTOMER";
};
export const backend = () =>
  process.env.API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:3001/api";
export async function currentUser(): Promise<SessionUser | null> {
  const token = (await cookies()).get("nexo_session")?.value;
  if (!token) return null;
  try {
    const res = await fetch(`${backend()}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    return (await res.json()).data;
  } catch {
    return null;
  }
}
export async function requireUser(role?: "ADMIN" | "CUSTOMER") {
  const user = await currentUser();
  if (!user) redirect("/login");
  if (role && user.role !== role) redirect("/acceso-denegado");
  return user;
}
export async function serverApi<T>(path: string): Promise<T> {
  const token = (await cookies()).get("nexo_session")?.value;
  const response = await fetch(`${backend()}${path}`, {
    cache: "no-store",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok)
    throw new Error(
      response.status === 404
        ? "NOT_FOUND"
        : "No se pudo consultar el catálogo.",
    );
  return (await response.json()).data as T;
}
