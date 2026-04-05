"use client"
import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation"

export default function SignInPage() {
  const router = useRouter()

  const handleGitHub = async () => {
    await authClient.signIn.social({
      provider: "github",
      callbackURL: "/dashboard",
    })
  }

  const handleGoogle = async () => {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/dashboard",
    })
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="flex flex-col gap-4 p-8 border border-gray-700 rounded">
        <h1 className="text-xl font-bold mb-2">Sign In</h1>
        <button
          onClick={handleGitHub}
          className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700"
        >
          Sign in with GitHub
        </button>
        <button
          onClick={handleGoogle}
          className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700"
        >
          Sign in with Google
        </button>
      </div>
    </div>
  )
}