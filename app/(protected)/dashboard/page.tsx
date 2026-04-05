import { withAuth } from "@workos-inc/authkit-nextjs"
import SessionDebug from "@/components/SessionDebug"

export default async function DashboardPage() {
  const { user } = await withAuth()

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <SessionDebug data={user} />
    </div>
  )
}