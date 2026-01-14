import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/configs/db";
import { usersTable } from "@/configs/schema";

/* ---------------- CREATE / GET USER ---------------- */
export async function POST(req: NextRequest) {
  try {
    const { userEmail, userName } = await req.json();

    if (!userEmail) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Check if user already exists
    const existingUser = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, userEmail));

    // If exists → return it
    if (existingUser.length > 0) {
      return NextResponse.json(existingUser[0]);
    }

    // Else → create new user
    const newUser = await db
      .insert(usersTable)
      .values({
        name: userName || "Anonymous",
        email: userEmail,
        credits: 3,
      })
      .returning();

    return NextResponse.json(newUser[0]);
  } catch (error) {
    console.error("USER API ERROR:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

/* ---------------- GET USER BY EMAIL ---------------- */
export async function GET(req: Request) {
  try {
    const reqUrl = req.url;
    const { searchParams } = new URL(reqUrl);
    const email = searchParams.get("email");

    if (!email) {
      return NextResponse.json({ error: "Email required" }, { status: 400 });
    }

    const result = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    return NextResponse.json(result[0] || null);
  } catch (error) {
    console.error("GET USER ERROR:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
