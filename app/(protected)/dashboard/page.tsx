import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import SessionDebug from "@/components/SessionDebug"

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <SessionDebug data={session} />
    </div>
  )
}