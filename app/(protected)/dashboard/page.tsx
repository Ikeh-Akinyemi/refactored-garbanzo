import SessionDebug from "@/components/SessionDebug";

// TODO: auth check goes here
// Replace the null stub with a real session fetch, e.g.:
//   const session = await getServerSession(authOptions);
//   const user = session?.user ?? null;
const user: { email: string } | null = null;
const session: unknown = null;

export default function DashboardPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-1 text-white">Dashboard</h1>
      {user ? (
        <p className="text-gray-400 mb-6">Signed in as {user.email}</p>
      ) : (
        <p className="text-yellow-500 mb-6 text-sm">
          Not authenticated — add auth library to protect this route.
        </p>
      )}
      <SessionDebug data={session} />
    </div>
  );
}
