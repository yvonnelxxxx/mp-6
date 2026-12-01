import { signOut } from "@/auth";
import UserInfo from "@/component/UserInfo";

async function logOut() {
    "use server";
    await signOut({ redirectTo: "/" });
}

export default async function GitProfilePage() {
    return (
        <div className="flex justify-center items-center min-h-screen p-20 bg-amber-50">
            <main className="flex flex-col items-center gap-6 p-16 bg-amber-200 rounded-2xl text-center">
                <UserInfo></UserInfo>
                <form action={logOut}>
                    <button type="submit" className="rounded-md bg-zinc-600 px-5 py-3 text-sm font-medium text-white">
                        Log out
                    </button>
                </form>
            </main>
        </div>
    );
}