"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verifyPassword, setSessionCookie, clearSessionCookie } from "@/lib/auth";

function safeRedirectTarget(from: FormDataEntryValue | null) {
  const value = typeof from === "string" ? from : "";
  return value.startsWith("/") && !value.startsWith("//") ? value : "/";
}

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");
  const from = safeRedirectTarget(formData.get("from"));

  if (!email || !password) {
    redirect(`/login?error=1&from=${encodeURIComponent(from)}`);
  }

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !user.active) {
    redirect(`/login?error=1&from=${encodeURIComponent(from)}`);
  }

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) {
    redirect(`/login?error=1&from=${encodeURIComponent(from)}`);
  }

  await setSessionCookie({
    sub: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  });

  redirect(from);
}

export async function logoutAction() {
  await clearSessionCookie();
  redirect("/login");
}
