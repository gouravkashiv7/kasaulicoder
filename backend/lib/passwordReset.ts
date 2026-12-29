import { createHash } from "node:crypto";
import { SignJWT } from "jose";
import { getJwtSecret } from "@/backend/lib/auth";

type ResettableAccount = {
  _id: { toString(): string };
  email: string;
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;
  save(): Promise<unknown>;
};

// Only a hash of the reset token is stored, so a leaked database copy can't
// be used to reset anyone's password.
export function hashResetToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

// Creates a one-time reset token (one hour unless told otherwise), stores its
// hash on the account and returns the link to email. Returns null when no
// safe origin is configured.
export async function issuePasswordResetLink(
  account: ResettableAccount,
  accountType: "staff" | "user",
  validHours = 1,
): Promise<string | null> {
  // Never build the link from the Host header: a forged header would
  // send the reset token to an attacker-controlled domain.
  const origin =
    process.env.NEXT_PUBLIC_BASE_URL ||
    (process.env.NODE_ENV !== "production" ? "http://localhost:3000" : "");
  if (!origin) {
    console.error("NEXT_PUBLIC_BASE_URL is not set; cannot send reset link");
    return null;
  }

  const token = await new SignJWT({
    id: account._id.toString(),
    email: account.email,
    type: accountType,
    resetPassword: true,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${validHours}h`)
    .sign(getJwtSecret());

  // Save the token hash to DB for one-time use validation
  account.resetPasswordToken = hashResetToken(token);
  account.resetPasswordExpires = new Date(Date.now() + validHours * 3600000);
  await account.save();

  return `${origin}/reset-password?token=${token}`;
}
