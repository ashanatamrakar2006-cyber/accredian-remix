import { NextResponse } from "next/server";

export async function GET() {
  const clients = [
    "TechNova",
    "Bluepeak Corp",
    "Orbit Systems",
    "Vertex Group",
    "Nimbus Labs",
    "Silverline Inc",
  ];

  return NextResponse.json({ clients });
}