import { NextRequest, NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const author = await convex.query(api.authors.getById, { 
      id: id as Id<"authors"> 
    });
    
    if (!author) {
      return NextResponse.json(
        { error: "Author not found" },
        { status: 404 }
      );
    }
    
    return NextResponse.json(author);
  } catch (error) {
    console.error("Error fetching author:", error);
    return NextResponse.json(
      { error: "Failed to fetch author" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { name, age, bio, avatar } = body;
    
    await convex.mutation(api.authors.update, {
      id: id as Id<"authors">,
      name: name || undefined,
      age: age || undefined,
      bio: bio || undefined,
      avatar: avatar || undefined,
    });

    // Fetch and return the updated author
    const updatedAuthor = await convex.query(api.authors.getById, { 
      id: id as Id<"authors"> 
    });
    
    if (!updatedAuthor) {
      return NextResponse.json(
        { error: "Author not found" },
        { status: 404 }
      );
    }
    
    return NextResponse.json(updatedAuthor);
  } catch (error) {
    console.error("Error updating author:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to update author" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    await convex.mutation(api.authors.remove, { 
      id: id as Id<"authors"> 
    });
    
    return NextResponse.json({ message: "Author deleted successfully" });
  } catch (error) {
    console.error("Error deleting author:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to delete author" },
      { status: 500 }
    );
  }
}
