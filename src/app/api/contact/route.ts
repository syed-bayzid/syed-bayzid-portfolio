import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { fail, ok, validateContact } from "@/lib/utils";
import { ContactInput, ContactMessage } from "@/types";

// POST /api/contact  -> saves a message in the demo database
export async function POST(req: NextRequest) {
  let body: Partial<ContactInput>;
  try {
    body = (await req.json()) as Partial<ContactInput>; // TYPE ASSERTION
  } catch {
    return NextResponse.json(fail("Invalid request body."), { status: 400 });
  }

  const [valid, error] = validateContact(body); // TUPLE destructuring
  if (!valid) return NextResponse.json(fail(error), { status: 400 });

  const message: ContactMessage = {
    id: crypto.randomUUID(),
    name: body.name!.trim(),
    email: body.email!.trim(),
    message: body.message!.trim(),
    createdAt: new Date().toISOString(),
  };
  db.messages.insert(message);

  return NextResponse.json(ok({ id: message.id, total: db.messages.count() }), { status: 201 });
}

// GET /api/contact -> how many messages are stored (demo)
export async function GET() {
  return NextResponse.json(ok({ total: db.messages.count() }));
}
