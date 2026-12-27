import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { ok } from "@/lib/utils";

// GET /api/skills
export async function GET() {
  return NextResponse.json(ok(db.skills.findAll()));
}
