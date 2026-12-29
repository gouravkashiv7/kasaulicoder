import bcrypt from "bcryptjs";
import { jwtVerify } from "jose";
import { NextResponse } from "next/server";
import { getJwtSecret } from "@/backend/lib/auth";
import connectDB from "@/backend/lib/db";
import { hashResetToken } from "@/backend/lib/passwordReset";
import { rateLimit } from "@/backend/lib/rateLimit";
import Staff from "@/backend/models/Staff";
import User from "@/backend/models/User";

export async function POST(req: Request) {
  try {
    if (!(await rateLimit(req, "reset", 10, 3600000))) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 },
      );
    }
    const { token, password } = await req.json();

    if (
      typeof token !== "string" ||
      typeof password !== "string" ||
      !token ||
      !password
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters" },
        { status: 400 },
      );
    }

    // Verify Token
    const { payload } = await jwtVerify(token, getJwtSecret());

    if (!payload.resetPassword) {
      return NextResponse.json(
        { error: "Invalid token type" },
        { status: 400 },
      );
    }

    await connectDB();

    const hashedPassword = await bcrypt.hash(password, 12);
    // One atomic update both checks and clears the token, so two concurrent
    // requests with the same link cannot both succeed.
    const Model = payload.type === "staff" ? Staff : User;
    const account = await Model.findOneAndUpdate(
      {
        _id: payload.id,
        resetPasswordToken: hashResetToken(token),
        resetPasswordExpires: { $gt: Date.now() },
      },
      {
        $set: { password: hashedPassword, passwordChangedAt: new Date() },
        $unset: { resetPasswordToken: 1, resetPasswordExpires: 1 },
      },
    );
    if (!account) {
      return NextResponse.json(
        { error: "Invalid or expired reset link. Please try again." },
        { status: 400 },
      );
    }

    return NextResponse.json({
      message: "Password updated successfully! You can now log in.",
    });
  } catch (error) {
    // Log only the error type: messages can echo the token
    console.error(
      "Reset password error:",
      error instanceof Error ? error.name : "unknown",
    );
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "ERR_JWT_EXPIRED"
    ) {
      return NextResponse.json(
        { error: "Reset link has expired. Please request a new one." },
        { status: 400 },
      );
    }
    return NextResponse.json(
      { error: "Invalid or expired token" },
      { status: 400 },
    );
  }
}
