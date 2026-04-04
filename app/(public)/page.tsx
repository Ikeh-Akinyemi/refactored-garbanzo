import Link from "next/link";

export default function HomePage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold mb-4 text-white">Auth Test Bench</h1>
      <p className="text-gray-400 mb-8">
        A minimal skeleton for evaluating Node.js authentication libraries. Drop in an auth
        provider and see session data flow through protected routes.
      </p>

      <div className="flex flex-col gap-3">
        <Link
          href="/dashboard"
          className="px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded text-white w-fit"
        >
          → Dashboard (protected)
        </Link>
        <Link
          href="/settings"
          className="px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded text-white w-fit"
        >
          → Settings (protected)
        </Link>
        <Link
          href="/api/public"
          className="px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded text-white w-fit"
          target="_blank"
        >
          → /api/public (open API)
        </Link>
        <Link
          href="/api/user"
          className="px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded text-white w-fit"
          target="_blank"
        >
          → /api/user (protected API)
        </Link>
      </div>
    </div>
  );
}
