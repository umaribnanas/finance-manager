import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center">
      <h1>Check your email</h1>
      <p>
        We sent a verification link to{" "}
        <strong>{params.email ?? "your email address."}</strong>
      </p>

      <Button asChild>
        <Link href="/signin">Back to Login</Link>
      </Button>

      {/* TODO: IMPLEMENT RESEND EMAIL */}
    </div>
  );
}
