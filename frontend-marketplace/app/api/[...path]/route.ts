import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { backend } from "@/lib/auth";
async function handler(
  req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  const route = path.join("/");
  if (
    !/^(auth\/(login|register|me|logout)|products(\/[1-9]\d*)?|categories)$/.test(
      route,
    )
  )
    return NextResponse.json(
      { success: false, message: "Ruta no encontrada.", data: null },
      { status: 404 },
    );
  if (["POST", "PUT", "DELETE"].includes(req.method)) {
    const origin = req.headers.get("origin");
    if (origin && origin !== new URL(req.url).origin)
      return NextResponse.json(
        { success: false, message: "Origen no permitido.", data: null },
        { status: 403 },
      );
  }
  const jar = await cookies();
  if (route === "auth/logout" && req.method === "POST") {
    const res = NextResponse.json({
      success: true,
      message: "Sesión cerrada.",
      data: null,
    });
    res.cookies.delete("nexo_session");
    return res;
  }
  try {
    const token = jar.get("nexo_session")?.value;
    const upstream = await fetch(`${backend()}/${route}${req.nextUrl.search}`, {
      method: req.method,
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: ["GET", "HEAD"].includes(req.method) ? undefined : await req.text(),
    });
    const result = await upstream.json();
    if (upstream.ok && ["auth/login", "auth/register"].includes(route)) {
      const jwt = result.data.token;
      delete result.data.token;
      const res = NextResponse.json(result, { status: upstream.status });
      res.cookies.set("nexo_session", jwt, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 7200,
      });
      res.headers.set("Cache-Control", "no-store");
      return res;
    }
    const res = NextResponse.json(result, { status: upstream.status });
    res.headers.set("Cache-Control", "no-store");
    return res;
  } catch {
    return NextResponse.json(
      {
        success: false,
        message:
          "El servidor está iniciando. Vuelve a intentar en unos segundos.",
        data: null,
      },
      { status: 503 },
    );
  }
}
export { handler as GET, handler as POST, handler as PUT, handler as DELETE };
