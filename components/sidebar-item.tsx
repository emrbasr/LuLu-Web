"use client";

import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

type Props = {
    label: string;
    href: string;
    iconSrc: string;

};

export const SidebarItem = ({ label, href, iconSrc }: Props) => {
    const pathName = usePathname();
    const active = pathName === href;
    return (
        <Button variant={active ? "sidebarOutline" : "sidebar"}

            className="justify-start h-[48px]"
            asChild
        >

            <Link href={href}>
                <Image className="mr-2" src={iconSrc} alt={label} width={32} height={32} />
                {label}
            </Link>
        </Button>
    );
};
