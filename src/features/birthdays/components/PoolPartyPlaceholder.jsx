/**
 * PoolPartyPlaceholder.jsx
 * ---------------------------------------------------------------
 * PURPOSE: Shown in the "Pool Party" tab until that feature is built.
 * TO REPLACE: build the real tab content and swap it in BirthdaysPage.jsx.
 * ---------------------------------------------------------------
 */
import { PartyPopper } from "lucide-react";
import { Card } from "@/components";

export default function PoolPartyPlaceholder() {
    return (
        <Card padded={false} className="flex flex-col items-center px-6 py-14 text-center">
            <div
                className="tilt-loop mb-4 flex h-14 w-14 items-center justify-center text-white"
                style={{
                    borderRadius: 18,
                    background: "linear-gradient(135deg, rgb(14,165,233), rgb(99,102,241))",
                }}
            >
                <PartyPopper size={26} />
            </div>
            <h2 className="text-lg font-bold text-black">Pool Party is under development</h2>
            <p className="mt-1 max-w-md text-sm text-gray-500">
                We're still working on this section. Check back soon!
            </p>
        </Card>
    );
}