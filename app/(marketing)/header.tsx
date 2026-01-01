import Image from "next/image";
import {
    SignInButton,
    SignUpButton,
    SignedIn,
    SignedOut,
    UserButton,
} from '@clerk/nextjs';

export const Header = () => {
    return (
        <header className="h-20 w-full border-b-2 border-slate-200 px-4 ">
            <div className="lg:max-w-5xl mx-auto flex items-center justify-between h-full">
                <div className="pt-8 pl-4 pb-7 flex items-center gap-x-3">
                    <Image src="/logo3.png" alt="Logo" width={50} height={50} />
                    <h1 className="font-extrabold text-2xl text-yellow-500 tracking-wide">
                        lu lu
                    </h1>

                </div>

                <div className="flex items-center gap-4">
                    <SignedOut>
                        <SignInButton>
                            <button className="text-sm font-medium hover:text-yellow-500 transition-colors cursor-pointer">
                                Giriş Yap
                            </button>
                        </SignInButton>
                        <SignUpButton>
                            <button className="bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg font-medium text-sm h-10 px-5 cursor-pointer transition-colors">
                                Kayıt Ol
                            </button>
                        </SignUpButton>
                    </SignedOut>
                    <SignedIn>
                        <UserButton />
                    </SignedIn>
                </div>
            </div>

        </header>
    );
};