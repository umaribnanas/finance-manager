import { DashboardSidebar, MobileSidebar } from "@/components/custom/dashboard";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  console.log(session);

  if (!session?.user) {
    redirect("/");
  }

  return (
    <div className="flex w-screen h-screen">
      <DashboardSidebar />
      <MobileSidebar />
      {children}
    </div>
  );
}
