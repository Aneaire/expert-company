import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { authors, insertAuthorSchema } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const [author] = await db.select().from(authors).where(eq(authors.id, id));
    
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
    
    // Validate input
    const validationResult = insertAuthorSchema.partial().safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: "Invalid input", details: validationResult.error.issues },
        { status: 400 }
      );
    }

    const updateData = {
      ...validationResult.data,
      updatedAt: new Date(),
    };

    const [updatedAuthor] = await db
      .update(authors)
      .set(updateData)
      .where(eq(authors.id, id))
      .returning();
    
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
      { error: "Failed to update author" },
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
    const [deletedAuthor] = await db
      .delete(authors)
      .where(eq(authors.id, id))
      .returning();
    
    if (!deletedAuthor) {
      return NextResponse.json(
        { error: "Author not found" },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ message: "Author deleted successfully" });
  } catch (error) {
    console.error("Error deleting author:", error);
    return NextResponse.json(
      { error: "Failed to delete author" },
      { status: 500 }
    );
  }
}