import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/dbConfig/db';
import { Task } from '@/lib/model/user.model';
import jwt from 'jsonwebtoken';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const token = req.cookies.get('token')?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
    const tasks = await Task.find({ userId: decoded.userId }).sort({ createdAt: -1 });
    return NextResponse.json(tasks);
  } catch (error) {
    return NextResponse.json({ error: "Fetch failed" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { title } = await req.json();
    const token = req.cookies.get('token')?.value;
    const decoded: any = jwt.verify(token!, process.env.JWT_SECRET!);

    const newTask = await Task.create({ 
      title, 
      userId: decoded.userId 
    });
    return NextResponse.json(newTask, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Create failed" }, { status: 500 });
  }
}