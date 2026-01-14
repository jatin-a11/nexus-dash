import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/dbConfig/db';
import { User } from '@/lib/model/user.model';
import jwt from 'jsonwebtoken';

// --- GET Method (Aapka existing code) ---
export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const token = req.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
    const user = await User.findById(decoded.userId).select('-password');
    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }
}

// --- PATCH Method (Naya: Profile Update ke liye) ---
export async function PATCH(req: NextRequest) {
  try {
    await connectDB();
    const token = req.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
    const { name } = await req.json(); // Frontend se naya naam lena

    const updatedUser = await User.findByIdAndUpdate(
      decoded.userId,
      { name },
      { new: true } // Updated data return karne ke liye
    ).select('-password');

    return NextResponse.json(updatedUser);
  } catch (error) {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}