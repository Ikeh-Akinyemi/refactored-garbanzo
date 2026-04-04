import NavBar from "@/components/NavBar";

// TODO: auth check goes here
// Retrieve the session using your auth library (e.g. getServerSession, auth(),
// getUser()) and redirect to the sign-in page if unauthenticated:
//
//   const session = await getServerSession(authOptions);
//   if (!session) redirect("/api/auth/signin");

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavBar />
      <main className="min-h-screen bg-gray-950 text-gray-100 p-8">{children}</main>
    </>
  );
}
