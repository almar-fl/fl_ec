import { cn } from "@/utils/cn";
import { ecTypeScale } from "./tokens";

export function ECText({ variant = "body", as, className, ...props }) {
    const Tag = as ?? ecTypeScale[variant].tag;
    return <Tag className={cn(ecTypeScale[variant].cls, className)} {...props} />;
}
