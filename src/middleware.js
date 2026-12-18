import { NextResponse } from "next/server";

export function middleware(req) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get("token")?.value;

  // Protected pages (login ke baghair access nahi mil sakta)
  const protectedRoutes = ["/dashboard", "/history", "/chatbot", "/profile"];
  const isProtected = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  // 1. Agar user login nahi hai aur protected page kholne ki koshish kare -> /login bhej dein
  if (isProtected && !token) {
    const loginUrl = new URL("/login", req.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/history/:path*", "/chatbot/:path*", "/profile/:path*"],
};