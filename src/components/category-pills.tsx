"use client";

import { categories } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

export function CategoryPills() {
    return (
        <section className="py-6 sm:py-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
                    <Badge
                        variant="default"
                        className="shrink-0 cursor-pointer px-4 py-2 text-sm font-medium rounded-full transition-all hover:shadow-md"
                    >
                        🔥 Todo
                    </Badge>
                    {categories.map((cat) => (
                        <Badge
                            key={cat.id}
                            variant="secondary"
                            className="shrink-0 cursor-pointer px-4 py-2 text-sm font-medium rounded-full transition-all hover:bg-primary hover:text-primary-foreground hover:shadow-md"
                        >
                            {cat.icon} {cat.name}
                        </Badge>
                    ))}
                </div>
            </div>
        </section>
    );
}
