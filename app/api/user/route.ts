import { NextResponse } from "next/server";

// TODO: auth check goes here
// Retrieve the session and return 401 if unauthenticated, e.g.:
//
//   const session = await getServerSession(authOptions);
//   if (!session) {
//     return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//   }
//   return NextResponse.json({ user: session.user });

export async function GET() {
  // Stub: no auth library installed yet
  return NextResponse.json({ error: "Unauthorized — auth library not installed" }, { status: 401 });
}
