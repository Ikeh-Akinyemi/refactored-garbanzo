import { auth } from "@/auth"
import SessionDebug from "@/components/SessionDebug"

export default async function DashboardPage() {
  const session = await auth()

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <SessionDebug data={session} />
    </div>
  )
}