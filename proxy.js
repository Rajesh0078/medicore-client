import { NextResponse } from "next/server";

const ROOT_DOMAIN = (process.env.NEXT_PUBLIC_ROOT_DOMAIN || "caremind.in")
  .replace(/^https?:\/\//, "")
  .split("/")[0]
  .split(":")[0]
  .toLowerCase();

const RESERVED_SUBDOMAINS = new Set(["www", "admin", "app"]);

const getHostname = (req) => {
  // Prefer the original public host when running behind Vercel/proxies.
  const forwardedHost = req.headers.get("x-forwarded-host");
  const host = (forwardedHost || req.headers.get("host") || "")
    .split(",")[0]
    .trim();

  return host.split(":")[0].toLowerCase().replace(/\.$/, "");
};

const extractSubdomain = (hostname) => {
  // Support tenant.localhost:3000 in local development.
  if (hostname.endsWith(".localhost")) {
    const subdomain = hostname.slice(0, -".localhost".length);

    return !subdomain.includes(".") && !RESERVED_SUBDOMAINS.has(subdomain)
      ? subdomain
      : null;
  }

  const rootSuffix = "." + ROOT_DOMAIN;

  if (
    !ROOT_DOMAIN ||
    hostname === ROOT_DOMAIN ||
    hostname === "www." + ROOT_DOMAIN ||
    !hostname.endsWith(rootSuffix)
  ) {
    return null;
  }

  const subdomain = hostname.slice(0, -rootSuffix.length);

  return !subdomain.includes(".") && !RESERVED_SUBDOMAINS.has(subdomain)
    ? subdomain
    : null;
};

const isPlatformHost = (hostname) =>
  hostname === ROOT_DOMAIN ||
  hostname === "www." + ROOT_DOMAIN ||
  hostname === "localhost" ||
  hostname === "127.0.0.1";

export function proxy(req) {
  const hostname = getHostname(req);
  const pathname = req.nextUrl.pathname;
  const subdomain = extractSubdomain(hostname);

  // Organization subdomains are handled separately from platform routes.
  if (subdomain) {
    const tenantUrl = req.nextUrl.clone();
    tenantUrl.pathname = "/s/" + subdomain + pathname;
    return NextResponse.rewrite(tenantUrl);
  }

  // Admin exists only at the root domain under /admin.
  // Never apply admin authentication to admin.<root-domain> or tenant hosts.
  if (
    isPlatformHost(hostname) &&
    (pathname === "/admin" || pathname.startsWith("/admin/"))
  ) {
    const adminToken = req.cookies.get("ADMIN_TOKEN")?.value;
    const isJWT =
      typeof adminToken === "string" &&
      /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(adminToken);

    if (!isJWT && pathname !== "/admin/login") {
      return NextResponse.redirect(new URL("/admin/login", req.url));
    }

    if (isJWT && pathname === "/admin/login") {
      return NextResponse.redirect(new URL("/admin/overview", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Exclude API routes, static files, image optimizations, and .png files.
    "/((?!api|_next/static|_next/image|.*\\.png|.*\\.ico$).*)",
  ],
};
