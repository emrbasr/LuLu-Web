import { Button } from "@/components/ui/button";
import Image from "next/image";

export const Footer = () => {
    return (
        <footer className="hidden lg:block h-20 w-full border-t-2
         border-slate-200 p-2">
            <div className="max-w-5xl mx-auto flex items-center
             justify-evenly h-full">
                <Button>
                    <Image src="/tr.svg"
                        alt="Turkish"
                        width={50}
                        height={50}
                        className="mr-4 rounded-md"
                    />
                    Türkçe
                </Button>
                <Button>
                    <Image src="/gb.svg"
                        alt="English"
                        width={50}
                        height={50}
                        className="mr-4 rounded-md"
                    />
                    English
                </Button>
                <Button>
                    <Image src="/de.svg"
                        alt="German"
                        width={50}
                        height={50}
                        className="mr-4 rounded-md"
                    />
                    German
                </Button>
                <Button>
                    <Image src="/fr.svg"
                        alt="French"
                        width={50}
                        height={50}
                        className="mr-4 rounded-md"
                    />
                    French
                </Button>
                <Button>
                    <Image src="/es.svg"
                        alt="Spanish"
                        width={50}
                        height={50}
                        className="mr-4 rounded-md"
                    />
                    Spanish
                </Button>
                <Button>
                    <Image src="/it.svg"
                        alt="Italian"
                        width={50}
                        height={50}
                        className="mr-4 rounded-md"
                    />
                    Italian
                </Button>
                <Button>
                    <Image src="/jp.svg"
                        alt="Japanese"
                        width={50}
                        height={50}
                        className="mr-4 rounded-md"
                    />
                    Japanese
                </Button>
            </div>
        </footer>
    );
};