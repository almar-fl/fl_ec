import type { ElementType, HTMLAttributes } from "react";
import { cn } from "@/utils/cn";
import { ecTypeScale } from "./tokens";

export type ECTextVariant = keyof typeof ecTypeScale;

export interface ECTextProps extends HTMLAttributes<HTMLElement> {
    variant?: ECTextVariant;
    as?: ElementType;
}

export function ECText({ variant = "body", as, className, ...props }: ECTextProps) {
    const Tag = (as ?? ecTypeScale[variant].tag) as ElementType;
    return <Tag className={cn(ecTypeScale[variant].cls, className)} {...props} />;
}
