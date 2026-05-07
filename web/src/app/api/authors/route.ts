import { NextRequest, NextResponse } from "next/server";
import { auth, clerkClient } from '@clerk/nextjs/server';
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export async function GET() {
  try {
    const allAuthors = await convex.query(api.authors.getAll, {});
    return NextResponse.json(allAuthors);
  } catch (error) {
    console.error("Error fetching authors from Convex:", error);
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
    const { name, age, bio, avatar } = body;
    
    // Basic validation
    if (!name || typeof name !== 'string' || name.length < 1) {
      return NextResponse.json(
        { error: "Name is required" },
        { status: 400 }
      );
    }

    if (!age || typeof age !== 'number' || age < 1 || age > 150) {
      return NextResponse.json(
        { error: "Valid age is required (1-150)" },
        { status: 400 }
      );
    }

    // Create new author via Convex
    const authorId = await convex.mutation(api.authors.create, {
      name,
      age,
      bio: bio || undefined,
      avatar: avatar || undefined,
    });

    // Fetch the created author to return
    const newAuthor = await convex.query(api.authors.getById, { id: authorId });
    
    return NextResponse.json(newAuthor, { status: 201 });
  } catch (error) {
    console.error("Error creating author:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create author" },
      { status: 500 }
    );
  }
}
