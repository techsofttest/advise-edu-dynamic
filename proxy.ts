import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const host = request.headers.get("host") || "";
  const proto =
    request.headers.get("x-forwarded-proto") ||
    request.nextUrl.protocol.replace(":", "");

  const isLocalhost =
    host.startsWith("localhost") ||
    host.startsWith("127.0.0.1") ||
    host.startsWith("[::1]");

  // Redirect non-HTTPS or non-www requests to https://www.* in production
  if (!isLocalhost && (proto !== "https" || !host.startsWith("www."))) {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.host = host.startsWith("www.") ? host : `www.${host}`;
    return NextResponse.redirect(url, 301);
  }

  // Forward pathname to server components / generateMetadata for automatic canonicals
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", request.nextUrl.pathname);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
