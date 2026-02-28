import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { signOutAction } from "./actions/auth";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  console.log(session);

  if (!session?.user) {
    return <NotLoggedIn />;
  }

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center">
      <div className="px-8 py-4 bg-black/90 border-2 border-teal-500">
        <h1 className="text-4xl font-bold text-white">Main Page</h1>
        <div className="text-white">
          <p>User: {session?.user.id}</p>
          <form action={signOutAction}>
            <Button type={"submit"}>Log out</Button>
          </form>
        </div>
      </div>
    </div>
  );
}

const NotLoggedIn = () => {
  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center">
      <div className="px-8 py-4 bg-black/90 border-2 border-teal-500">
        <h1 className="text-4xl font-bold text-white">Welcome to MineGame</h1>
        <div className="py-8 flex gap-4">
          <Button asChild>
            <Link href={"/signup"}>Create an account</Link>
          </Button>
          <Button asChild variant={"outline"}>
            <Link href={"/signin"}>Sign in</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};
