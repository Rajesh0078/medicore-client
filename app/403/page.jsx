import Link from "next/link";

export default function ForbiddenPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md text-center">
        <div className="mb-5 text-7xl font-bold text-[#041d51]">
          403
        </div>

        <h1 className="mb-2 text-xl font-semibold text-gray-900">
          Access Denied
        </h1>

        <p className="mb-6 text-sm leading-6 text-gray-600">
          You don&apos;t have permission to access this resource.
          Please contact your administrator if you believe this is a mistake.
        </p>

        <Link
          href="/admin"
          className="inline-flex items-center justify-center rounded-[6px] bg-[#2256da] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1b46b5]"
        >
          Back to Dashboard
        </Link>
      </div>
    </main>
  );
}