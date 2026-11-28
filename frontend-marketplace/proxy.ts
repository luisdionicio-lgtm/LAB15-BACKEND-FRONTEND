import { NextRequest, NextResponse } from "next/server";
export function proxy(request: NextRequest) {
  const token = request.cookies.get("nexo_session")?.value;
  if (!token) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  // Comprobación optimista. Cada página protegida verifica además la sesión con el backend.
  try {
    const payload = JSON.parse(
      Buffer.from(token.split(".")[1], "base64url").toString(),
    );
    if (!payload.exp || payload.exp * 1000 < Date.now()) throw new Error();
    if (
      request.nextUrl.pathname.startsWith("/admin") &&
      payload.role !== "ADMIN"
    )
      return NextResponse.redirect(new URL("/acceso-denegado", request.url));
  } catch {
    const res = NextResponse.redirect(new URL("/login", request.url));
    res.cookies.delete("nexo_session");
    return res;
  }
  return NextResponse.next();
}
export const config = { matcher: ["/", "/products/:path*", "/admin/:path*"] };
