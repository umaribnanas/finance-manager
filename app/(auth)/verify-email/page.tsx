import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 text-center space-y-6">
        {/* Icon */}
        <div className="mx-auto w-14 h-14 flex items-center justify-center rounded-full bg-blue-50">
          <svg
            className="w-7 h-7 text-blue-600"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16 12H8m0 0l4-4m-4 4l4 4"
            />
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-semibold text-gray-900">
          Check your email
        </h1>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed">
          We&apos;ve sent a verification link to <br />
          <strong className="text-gray-900">
            {params.email ?? "your email address"}
          </strong>
          . Please open the link to activate your account.
        </p>

        {/* Actions */}
        <div className="flex flex-col gap-3 pt-2">
          <Button asChild className="w-full">
            <Link href="/signin">Back to Login</Link>
          </Button>

          {/* Future resend button */}
          {/* 
      <Button variant="outline" className="w-full">
        Resend Email
      </Button> 
      */}
        </div>

        {/* Helper text */}
        <p className="text-xs text-gray-500 pt-2">
          Didn&apos;t receive it? Check your spam folder.
        </p>
      </div>
    </div>
  );
}
