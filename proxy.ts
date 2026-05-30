import { NextRequest, NextResponse } from "next/server";

const protectedRoutes = [
  "/dashboard",
  "/clients",
  "/alerts",
  "/actions",
  "/predictions",
  "/reports",
  "/notifications",
  "/search",
  "/settings",
  "/admin",
];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("access_token")?.value;
  const isProtected = protectedRoutes.some((route) => pathname.startsWith(route));

  if (isProtected && !token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/clients/:path*",
    "/alerts/:path*",
    "/actions/:path*",
    "/predictions/:path*",
    "/reports/:path*",
    "/notifications/:path*",
    "/search/:path*",
    "/settings/:path*",
    "/admin/:path*",
  ],
};
