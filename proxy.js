import { NextResponse } from "next/server";

const rootDomain = "caremind.in";

const extractSubdomain = (req) => {
  const host = req.headers.get("host");
  const hostname = host.split(":")[0];

  if (hostname.includes(".localhost")) {
    return hostname.split(".")[0];
  }

  const rootDomainFormatted = rootDomain.split(":")[0];

  const isSubDomain =
    hostname !== rootDomainFormatted &&
    hostname !== `www.${rootDomainFormatted}` &&
    hostname.endsWith(`.${rootDomainFormatted}`);

  return isSubDomain ? hostname.replace(`.${rootDomainFormatted}`, "") : null;
};

export async function proxy(req) {
  const subdomain = extractSubdomain(req);
  const pathname = req.nextUrl.pathname;

  if (subdomain) {
    const tenantToken = req.cookies.get("TENANT_TOKEN")?.value || null;
    const isJWT =
      typeof tenantToken === "string" &&
      /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(tenantToken);

    if (!isJWT && pathname !== "/login") {
      return NextResponse.redirect(new URL("/login", req.url));
    }

    if (isJWT && pathname === "/login") {
      return NextResponse.redirect(new URL("/", req.url));
    }

    return NextResponse.rewrite(new URL(`/s/${subdomain}${pathname}`, req.url));
  }

  if (!subdomain && pathname.startsWith("/admin/")) {
    const adminToken = req.cookies.get("ADMIN_TOKEN")?.value || null;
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
    // Exclude API routes, static files, image optimizations, and .png files
    "/((?!api|_next/static|_next/image|.*\\.png|.*\\.ico$).*)",
  ],
};
