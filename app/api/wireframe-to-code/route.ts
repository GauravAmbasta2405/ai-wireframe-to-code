import { db } from "@/configs/db";
import { usersTable, WireframeToCodeTable } from "@/configs/schema";
import { desc, eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

/* ---------------- CREATE RECORD ---------------- */
export async function POST(req: NextRequest) {
  try {
    const { description, imageUrl, model, uid, email } = await req.json();

    if (!email || !uid) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Get user credits
    const creditResult = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    if (!creditResult.length || !creditResult[0]) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const userCredits = creditResult[0].credits ?? 0;

    if (userCredits <= 0) {
      return NextResponse.json(
        { error: "Not enough credits" },
        { status: 403 }
      );
    }

    // Insert record
    const result = await db
      .insert(WireframeToCodeTable)
      .values({
        uid: uid.toString(),
        description,
        imageUrl,
        model,
        createdBy: email,
      })
      .returning({ id: WireframeToCodeTable.id });

    // Update credits
    await db
      .update(usersTable)
      .set({ credits: userCredits - 1 })
      .where(eq(usersTable.email, email));

    return NextResponse.json(result);
  } catch (error) {
    console.error("POST error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/* ---------------- GET RECORD ---------------- */
export async function GET(req: Request) {
  try {
    const reqUrl = req.url;
    const { searchParams } = new URL(reqUrl);
    const uid = searchParams.get("uid");
    const email = searchParams.get("email");

    if (uid) {
      const result = await db
        .select()
        .from(WireframeToCodeTable)
        .where(eq(WireframeToCodeTable.uid, uid));

      return NextResponse.json(result[0] || null);
    }

    if (email) {
      const result = await db
        .select()
        .from(WireframeToCodeTable)
        .where(eq(WireframeToCodeTable.createdBy, email))
        .orderBy(desc(WireframeToCodeTable.id));

      return NextResponse.json(result);
    }

    return NextResponse.json({ error: "No record found" });
  } catch (error) {
    console.error("GET error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/* ---------------- UPDATE CODE ---------------- */
export async function PUT(req: NextRequest) {
  try {
    const { uid, codeResp } = await req.json();

    if (!uid) {
      return NextResponse.json({ error: "UID required" }, { status: 400 });
    }

    const result = await db
      .update(WireframeToCodeTable)
      .set({ code: codeResp })
      .where(eq(WireframeToCodeTable.uid, uid))
      .returning({ uid: WireframeToCodeTable.uid });

    return NextResponse.json(result);
  } catch (error) {
    console.error("PUT error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
