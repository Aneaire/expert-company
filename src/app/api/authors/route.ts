import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { authors, insertAuthorSchema } from "@/lib/db/schema";
import { auth, clerkClient } from '@clerk/nextjs/server';


export async function GET() {
  try {
    const allAuthors = await db.select().from(authors);
    return NextResponse.json(allAuthors);
  } catch (error) {
    console.error("Error fetching authors:", error);
    return NextResponse.json(
      { error: "Failed to fetch authors" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // Check authentication and admin role
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    // Check if user has admin role
    const clerk = await clerkClient();
    const user = await clerk.users.getUser(userId);

    if (user.publicMetadata?.role !== 'admin') {
      return NextResponse.json(
        { error: "Admin access required" },
        { status: 403 }
      );
    }

    const body = await request.json();
    
    // Validate input
    const validationResult = insertAuthorSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: "Invalid input", details: validationResult.error.issues },
        { status: 400 }
      );
    }

    const { name, age } = validationResult.data;
    
    // Create new author
    const newAuthor = {
      id: crypto.randomUUID(),
      name,
      age,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const [insertedAuthor] = await db.insert(authors).values(newAuthor).returning();
    
    return NextResponse.json(insertedAuthor, { status: 201 });
  } catch (error) {
    console.error("Error creating author:", error);
    return NextResponse.json(
      { error: "Failed to create author" },
      { status: 500 }
    );
  }
}