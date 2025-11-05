export { auth as middleware } from "@/lib/auth";

export const config = {
  matcher: ["/dashboard/:path*"],
};

// Force middleware to use Node.js runtime instead of Edge runtime
export const runtime = "nodejs";
