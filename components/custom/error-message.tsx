import { cn } from "@/lib/utils";

interface ErrorMessageProps {
  id?: string;
  message?: string;
  className?: string;
}

export default function ErrorMessage({
  id,
  message,
  className,
}: ErrorMessageProps) {
  if (!message) return null;

  return (
    <p id={id} className={cn("text-red-500 text-sm mt-1", className)}>
      {message}
    </p>
  );
}
