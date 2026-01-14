import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
// IMPORTANT: Relative paths use karein kyunki alias (@) resolve nahi ho raha
import { connectDB } from '../../../../lib/dbConfig/db'; 
import { User } from '../../../../lib/model/user.model';

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    // Model mein agar password 'select: false' hai, toh '.select("+password")' zaroori hai
    const user = await User.findOne({ email }).select("+password");
    
    if (!user) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    // Check karein ki JWT_SECRET .env file mein hai ya nahi
    if (!process.env.JWT_SECRET) {
      console.error("CRITICAL: JWT_SECRET is not defined in .env");
      return NextResponse.json({ error: "Server configuration error" }, { status: 500 });
    }

    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    const response = NextResponse.json({
      message: "Login successful",
      user: { id: user._id, name: user.name, email: user.email }
    });

    // Cookie settings
    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax', // 'strict' kabhi kabhi cross-page navigation mein issue karta hai
      maxAge: 86400,
      path: '/',
    });

    return response;

  } catch (error: any) {
    console.error("LOGIN_ERROR_LOG:", error.message);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}