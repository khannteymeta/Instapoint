import { auth } from "./auth";
import { NextResponse } from "next/server";
import { appConfig } from "./app.config";

// export default NextAuth(authConfig).auth;

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|.*\\.png$).*)",
    "/api/v1/:path*",
  ],
};

// export async function middleware(req: NextRequest) {
//   const url = req.nextUrl

//   // Rewrite API URL to the correct backend API
//   if (url.pathname.startsWith('/api/v1/')) {
//     const session = await auth();

//     req.nextUrl.href = `${appConfig.baseAPIUrl}${url.pathname}${url.search}`
//     console.log(`[Internal API] Rewriting to: ${req.nextUrl}`, session?.user)

//     return NextResponse.rewrite(req.nextUrl, {
//       headers: {
//         ...req.headers,
//         "authorization": `Session-Token ${session?.user?.session_token || ''}`
//       },
//     })
//   }

//   // Handle other routes
//   return NextResponse.next()
// }

export default auth((req) => {
  const url = req.nextUrl;

  //   // Rewrite API URL to the correct backend API
  if (url.pathname.startsWith("/api/v1/")) {
    req.nextUrl.href = `${appConfig.baseAPIUrl}${url.pathname}${url.search}`;
    console.log(`[Internal API] Rewriting to: ${req.nextUrl}`, req.auth?.user);

    return NextResponse.rewrite(req.nextUrl, {
      headers: {
        ...req.headers,
        authorization: `Session-Token ${req.auth?.user?.session_token || ""}`,
      },
    });
  }

  if (
    !req.auth &&
    req.nextUrl.pathname !== "/auth/login" &&
    req.nextUrl.pathname !== "/" &&
    req.nextUrl.pathname !== "/auth/signup" &&
    req.nextUrl.pathname !== "/" &&
    req.nextUrl.pathname !== "/auth/forgot-password"
  ) {
    const newUrl = new URL("/auth/login", req.nextUrl.origin);
    return Response.redirect(newUrl);
  }
});
