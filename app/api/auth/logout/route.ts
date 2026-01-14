import { NextResponse } from 'next/server';

export async function POST() {
  try {
    const response = NextResponse.json(
      { message: "Logout successful", success: true },
      { status: 200 }
    );

    // Cookie ko clear karne ke liye use expires kar dete hain
    response.cookies.set("token", "", {
      httpOnly: true,
      expires: new Date(0), // Turant expire karne ke liye
      path: '/',
    });

    return response;
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}