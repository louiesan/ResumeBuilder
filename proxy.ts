import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { auth } from "./auth";
import { authRoutes, protectedRoutes } from "./lib/protectedRoutes";
// This function can be marked `async` if using `await` inside
export async function proxy(request: NextRequest) {
  const isAuthenticated = await auth();
  const url = new URL(request.url);
  const isProtected = protectedRoutes.some((ele) =>
    url.pathname.startsWith(ele),
  );
  const isLoginRoute = authRoutes.some((ele) => url.pathname.startsWith(ele));

  if (!isAuthenticated && isProtected) {
    return NextResponse.redirect(new URL("/signin", url.origin));
  }
  if (isLoginRoute && isAuthenticated) {
    return NextResponse.redirect(new URL("/myDashboard", url.origin));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    "/myDashboard/:path*",
    "/sign-in",
    "/sign-up",
  ],
};
