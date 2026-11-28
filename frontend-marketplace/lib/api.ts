import type { ApiResponse } from "@/types/product";
export const API_URL =
  typeof window !== "undefined"
    ? "/api"
    : process.env.API_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      "http://localhost:3001/api";
export const money = (n: number) =>
  new Intl.NumberFormat("es-PE", { style: "currency", currency: "PEN" }).format(
    n,
  );
export async function api<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    cache: "no-store",
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  const result: ApiResponse<T> = await response.json();
  if (!response.ok || !result.success)
    throw new Error(result.message || "No se pudo completar la solicitud.");
  return result.data;
}
