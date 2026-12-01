import Image from "next/image";
import {redirect} from "next/navigation";
import { auth }  from "@/auth";


export default async function UserInfo() {

    const session = await auth();
    const user = session?.user;
    if(!user){
        redirect("/");
    }
    return (
        <div>
            <h1 className="font-bold text-3xl text-zinc-600">Your Information</h1>
            {user.image ? (
                <Image
                    src={user.image}
                    alt="avatar"
                    width={96}
                    height={96}
                    className="rounded-full mx-auto"
                />
            ) : null}
            <h2 className="text-2xl font-semibold text-zinc-600">
                {user.name || "GitHub User"}
            </h2>
            <h2 className="text-2xl text-zinc-600">
                {user.email || "Email unavailable"}
            </h2>
            <p className="text-zinc-600">Signed in with: GitHub</p>
        </div>
    );
}
