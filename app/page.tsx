import { signIn } from "@/auth";


async function signInWithGitHub() {
  "use server";
  await signIn("github", { redirectTo: "/gitprofile" });
}

export default async function Home() {
    return (
        <div className="flex justify-center items-center min-h-screen p-20 bg-amber-50">
          <main className="flex justify-center items-center w-full max-w-2xl py-32 px-16 bg-amber-200 rounded-2xl">
            <div className="flex flex-col items-center gap-6 text-center">
              <h1 className="font-bold text-3xl text-zinc-600">OAuth</h1>
              <form action={signInWithGitHub}>
                <button type="submit" className="rounded-md bg-zinc-600 px-5 py-3 text-sm font-medium text-white">
                  Sign in with GitHub
                </button>
              </form>
            </div>
          </main>
        </div>
    );
}