"use server";

import { auth } from "@/lib/auth";
import { signInSchema, SignUp, signUpSchema } from "@/lib/definitions";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import z from "zod";

export type SignUpState = {
  errors?: {
    name?: string;
    email?: string;
    password?: string;
  };
  message?: string;
  values?: {
    name?: string;
    email?: string;
    password?: string;
  };
};

export type SignInState = {
  errors?: {
    email?: string;
    password?: string;
  };
  message?: string;
  values?: {
    email?: string;
    password?: string;
  };
};

async function validateTurnstile(token: string, remoteip?: string) {
  try {
    const body = new URLSearchParams({
      secret: process.env.TURNSTILE_SECRET_KEY!,
      response: token,
    });

    if (remoteip) body.append("remoteip", remoteip);

    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body,
      },
    );

    return await response.json();
  } catch (error) {
    console.error("Turnstile validation error:", error);
    return { success: false };
  }
}

// CREATE AN ACCOUNT
export async function signUpAction(
  prevState: SignUpState | undefined,
  formData: FormData,
): Promise<SignUpState> {
  const rawData = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
    name: formData.get("name") as string,
    token: formData.get("cf-turnstile-response") as string,
  };

  const result = signUpSchema.safeParse(rawData);

  if (!result.success) {
    const fieldErrors = z.treeifyError(result.error);

    return {
      errors: {
        name: fieldErrors.properties?.name?.errors?.[0],
        email: fieldErrors.properties?.email?.errors?.[0],
        password: fieldErrors.properties?.password?.errors?.[0],
      },
      values: rawData,
      message: undefined,
    };
  }

  try {
    const turnstile = await validateTurnstile(rawData.token);

    if (!turnstile.success) {
      return {
        message: "Bot verification failed. Please try again.",
        values: rawData,
      };
    }

    await auth.api.signUpEmail({
      body: {
        email: result.data.email,
        password: result.data.password,
        name: result.data.name,
      },
    });
  } catch (err: any) {
    console.error(err);
    return {
      message: err.message || "Something went wrong during sign up",
      values: rawData,
    };
  }

  redirect(`/verify-email?email=${encodeURIComponent(result.data.email)}`);
}

// LOGIN TO ACCOUNT
export async function signInAction(
  prevState: SignInState | undefined,
  formData: FormData,
): Promise<SignInState> {
  const rawData = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const result = signInSchema.safeParse(rawData);

  if (!result.success) {
    const fieldErrors = z.treeifyError(result.error);

    return {
      errors: {
        email: fieldErrors.properties?.email?.errors?.[0],
        password: fieldErrors.properties?.password?.errors?.[0],
      },
      values: rawData,
      message: undefined,
    };
  }

  try {
    await auth.api.signInEmail({
      body: {
        email: result.data.email,
        password: result.data.password,
      },
    });
  } catch (err: any) {
    console.error(err);
    return { message: err.message || "Something went wrong during sign up" };
  }

  redirect("/dashboard");
}

// LOGOUT FROM ACCOUNT
export async function signOutAction() {
  await auth.api.signOut({
    headers: await headers(),
  });

  redirect("/");
}
