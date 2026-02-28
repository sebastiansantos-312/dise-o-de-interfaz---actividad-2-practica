import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/data";
import type { Product } from "@/lib/types";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    return (
        <Link href={`/producto/${product.id}`} className="group block">
            <Card className="overflow-hidden border-border/50 bg-card transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 hover:border-primary/20">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <Image
                        src={product.images[0]}
                        alt={product.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    {product.featured && (
                        <Badge className="absolute top-3 left-3 bg-primary/90 backdrop-blur-sm text-xs">
                            ⭐ Destacado
                        </Badge>
                    )}
                    <Badge
                        variant="secondary"
                        className="absolute top-3 right-3 backdrop-blur-sm bg-black/50 text-white border-0 text-xs capitalize"
                    >
                        {product.condition}
                    </Badge>
                </div>

                {/* Content */}
                <CardContent className="p-4">
                    <p className="text-lg font-bold text-primary">
                        {formatPrice(product.price)}
                    </p>
                    <h3 className="mt-1 text-sm font-medium text-foreground line-clamp-2 leading-snug group-hover:text-primary transition-colors">
                        {product.title}
                    </h3>
                    <div className="mt-2.5 flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{product.location}</span>
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
}
