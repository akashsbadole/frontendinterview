import { NextRequest, NextResponse } from "next/server";

const users = ["Asha", "Ravi", "Neha", "Jordan", "Priya"];

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim().toLowerCase() ?? "";
  const matches = users.filter((user) => user.toLowerCase().includes(query));

  return NextResponse.json({ users: matches }, {
    headers: { "Cache-Control": "private, max-age=30" },
  });
}
