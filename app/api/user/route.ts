import { db } from "@/config/db";
import { usersTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const user = await currentUser();

  if (!user?.primaryEmailAddress?.emailAddress) {
    return NextResponse.json(
      { error: "User email not found" },
      { status: 400 },
    );
  }

  const userEmail = user.primaryEmailAddress.emailAddress;

  //if user already exists in db
  const users = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, userEmail));

  if (users?.length == 0) {
    try {
      const newUser = await db
        .insert(usersTable)
        .values({
          email: userEmail,
          name: user?.firstName || "User",
        })
        .returning();

      return NextResponse.json(newUser[0]);
    } catch (error: any) {
      // If duplicate key error, query and return existing user
      if (error.code === "23505") {
        const existingUser = await db
          .select()
          .from(usersTable)
          .where(eq(usersTable.email, userEmail));
        return NextResponse.json(existingUser[0]);
      }
      throw error;
    }
  }

  return NextResponse.json(users[0]);
}
