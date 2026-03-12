import { HeroSkeleton, RowSkeleton } from "@/components/Skeletons";

export default function Loading() {
    return (
        <div>
            <HeroSkeleton />
            <div className="space-y-2 pb-12 -mt-8 relative z-10">
                <RowSkeleton />
                <RowSkeleton />
                <RowSkeleton />
                <RowSkeleton />
            </div>
        </div>
    );
}
