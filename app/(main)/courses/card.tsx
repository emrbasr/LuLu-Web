import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import Image from "next/image";
type Props = {
    id: number;
    title: string;
    imageSource: string;
    onClick: (id: number) => void;
    disabled?: boolean;
    active?: boolean;
};

export const Card = ({
    id,
    title,
    imageSource,
    onClick,
    disabled,
    active
}: Props) => {
    return (
        <div onClick={() => onClick(id)}
            className={cn("h-full border-2 rounded-xl border-b-4 hover:bg-black/5 cursor-pointer active::border-b-2 flex flex-col items-center justify-between p-3 pb-6 min-h-[217px] min-w-[210px]", disabled && "pointer-events-none opacity-50")}
        >
            <div className="min-[24px] w-full flex items-center justify-end">
                {active && (
                    <div className="rounded-md bg-yellow-500 flex items-center justify-center p-1.5">
                        <Check className="stroke-[4] h-4 w-4 text-white" />
                    </div>
                )}
            </div>
            <div className="flex flex-col items-center justify-center">
                <Image
                    src={imageSource}
                    alt={title}
                    width={93.33}
                    height={70}
                    className="rounded-lg drop-shadow-md border object-cover"
                />
                <p className="text-center mt-3 font-semibold text-neutral-800">
                    {title}
                </p>
            </div>
        </div>
    );
};
