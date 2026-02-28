import { Button } from "@/components/ui/button";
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
    <div className="min-h-screen w-full flex items-center justify-center bg-linear-to-br from-slate-950 via-black to-teal-950">
      <div className="px-10 py-12 rounded-2xl bg-black/70 backdrop-blur border border-teal-500/40 shadow-xl text-center max-w-md w-full">
        <h1 className="text-5xl font-bold tracking-tight text-white">
          Fin<span className="text-teal-400">man</span>
        </h1>

        <p className="mt-4 text-gray-400 text-sm">
          Simple personal finance tracking. Understand your money. Build better
          habits.
        </p>

        <div className="mt-10 flex gap-4">
          <Button className="flex-1" asChild>
            <Link href="/signup">Get Started</Link>
          </Button>

          <Button className="flex-1" variant={"outline"} asChild>
            <Link href="/signin">Sign In</Link>
          </Button>
        </div>

        <p className="mt-8 text-xs text-gray-600">
          Track expenses • Monitor investments • Stay in control
        </p>
      </div>
    </div>
  );
};
