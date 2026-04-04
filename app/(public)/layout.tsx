import NavBar from "@/components/NavBar";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavBar />
      <main className="min-h-screen bg-gray-950 text-gray-100 p-8">{children}</main>
    </>
  );
}
