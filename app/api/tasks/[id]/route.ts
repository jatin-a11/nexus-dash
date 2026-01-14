import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/dbConfig/db';
import { Task } from '@/lib/model/user.model';

// DELETE Method
export async function DELETE(
  req: Request, 
  { params }: { params: Promise<{ id: string }> } // Type ko Promise mein badlein
) {
  try {
    await connectDB();
    
    // Yahan await lagana zaroori hai
    const { id } = await params; 

    if (!id) {
      return NextResponse.json({ error: "ID is required" }, { status: 400 });
    }

    await Task.findByIdAndDelete(id);
    return NextResponse.json({ message: "Task deleted successfully" });
  } catch (error) {
    console.error("Delete Error:", error);
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}

// PATCH Method
export async function PATCH(
  req: Request, 
  { params }: { params: Promise<{ id: string }> } // Type ko Promise mein badlein
) {
  try {
    await connectDB();
    
    // Yahan bhi await lagana zaroori hai
    const { id } = await params; 
    const { status } = await req.json();

    const updatedTask = await Task.findByIdAndUpdate(
      id, 
      { status }, 
      { new: true }
    );

    return NextResponse.json(updatedTask);
  } catch (error) {
    console.error("Update Error:", error);
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}