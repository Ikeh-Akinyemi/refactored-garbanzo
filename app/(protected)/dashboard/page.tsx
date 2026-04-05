import { currentUser } from "@clerk/nextjs/server"
import SessionDebug from "@/components/SessionDebug"

export default async function DashboardPage() {
  const user = await currentUser()

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <SessionDebug data={JSON.parse(JSON.stringify(user))} />
    </div>
  )
}