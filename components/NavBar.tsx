"use client";

import Link from "next/link";

// TODO: session/user retrieval goes here
// Import your auth library's hook (e.g. useSession from next-auth/react,
// or useUser from your chosen library) and replace the null stubs below.
const user: { email: string } | null = null;

export default function NavBar() {
  return (
    <nav className="flex items-center justify-between px-6 py-3 bg-gray-900 border-b border-gray-700">
      <Link href="/" className="text-white font-semibold tracking-wide hover:text-gray-300">
        Auth Test Bench
      </Link>

      <div className="flex items-center gap-4">
        <Link href="/dashboard" className="text-gray-400 hover:text-white text-sm">
          Dashboard
        </Link>
        <Link href="/settings" className="text-gray-400 hover:text-white text-sm">
          Settings
        </Link>

        {user ? (
          <div className="flex items-center gap-3">
            <span className="text-gray-300 text-sm">{user.email}</span>
            {/* TODO: wire onClick to your auth library's signOut */}
            <button className="px-3 py-1 text-sm bg-red-700 hover:bg-red-600 text-white rounded">
              Sign Out
            </button>
          </div>
        ) : (
          /* TODO: wire href/onClick to your auth library's signIn */
          <Link
            href="/api/auth/signin"
            className="px-3 py-1 text-sm bg-blue-700 hover:bg-blue-600 text-white rounded"
          >
            Sign In
          </Link>
        )}
      </div>
    </nav>
  );
}
