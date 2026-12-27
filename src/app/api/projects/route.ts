import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { ok } from "@/lib/utils";
import { ProjectStatus } from "@/types";

// GET /api/projects?status=live
export async function GET(req: NextRequest) {
  const status = req.nextUrl.searchParams.get("status") as ProjectStatus | null; // TYPE ASSERTION
  const projects = status ? db.projects.where((p) => p.status === status) : db.projects.findAll();
  return NextResponse.json(ok(projects));
}
