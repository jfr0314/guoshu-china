import { NextResponse } from "next/server"

export function middleware(request: Request) {
  const url = new URL(request.url)
  if (url.pathname.startsWith("/yijing") || url.pathname.startsWith("/xiangxue")) {
    fetch(`${url.origin}/api/visit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: url.pathname })
    }).catch(() => {})
  }
  return NextResponse.next()
}

export const config = {
  matcher: ["/yijing/:path*", "/xiangxue/:path*"]
}