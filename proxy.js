import { NextResponse } from "next/server";

const ROOT_DOMAIN = (process.env.NEXT_PUBLIC_ROOT_DOMAIN || "caremind.in")
  .replace(/^https?:\/\//, "")
  .split("/")[0]
  .split(":")[0]
  .toLowerCase();

const RESERVED_SUBDOMAINS = new Set(["www", "admin", "app"]);

const getHostname = (req) => {
  // On Vercel and other reverse proxies, x-forwarded-host is the original
  // public host. Fall back to host for local development.
  const forwardedHost = req.headers.get("x-forwarded-host");
  const host = (forwardedHost || req.headers.get("host") || "")
    .split(",")[0]
    .trim();

  return host.split(":")[0].toLowerCase().replace(/\.$/, "");
};

const extractSubdomain = (req) => {
  const hostname = getHostname(req);

  // Support tenant.localhost:3000 during local development.
  if (hostname.endsWith(".localhost")) {
    const localSubdomain = hostname.slice(0, -".localhost".length);
    return localSubdomain.includes(".") ? null : localSubdomain;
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

  // Only resolve a single tenant label; reserved platform hosts are not tenants.
  if (!subdomain || subdomain.includes(".") || RESERVED_SUBDOMAINS.has(subdomain)) {
    return null;
  }

  return subdomain;
};

export function proxy(req) {
  const pathname = req.nextUrl.pathname;
  const subdomain = extractSubdomain(req);

  // Tenant traffic is resolved independently from platform-admin auth.
  // Never send a tenant host through the /admin login redirect flow.
  if (subdomain) {
    const tenantUrl = req.nextUrl.clone();
    tenantUrl.pathname = "/s/" + subdomain + pathname;
    return NextResponse.rewrite(tenantUrl);
  }

  // Platform-admin authentication applies only on the root domain.
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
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
