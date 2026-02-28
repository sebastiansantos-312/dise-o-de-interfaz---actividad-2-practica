import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Calendar, Phone, MessageCircle, Shield, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { getProductById, formatPrice, getCategoryById } from "@/lib/data";

interface ProductPageProps {
    params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
    const { id } = await params;
    const product = getProductById(id);

    if (!product) {
        notFound();
    }

    const category = getCategoryById(product.categoryId);

    return (
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
            >
                <ArrowLeft className="h-4 w-4" />
                Volver al inicio
            </Link>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
                {/* Images */}
                <div className="lg:col-span-3 space-y-3">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted shadow-lg">
                        <Image
                            src={product.images[0]}
                            alt={product.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 60vw"
                            priority
                        />
                    </div>
                    {product.images.length > 1 && (
                        <div className="flex gap-2 overflow-x-auto pb-1">
                            {product.images.slice(1).map((img, i) => (
                                <div
                                    key={i}
                                    className="relative h-24 w-32 shrink-0 overflow-hidden rounded-xl bg-muted ring-2 ring-transparent hover:ring-primary/40 transition-all cursor-pointer"
                                >
                                    <Image
                                        src={img}
                                        alt={`${product.title} - imagen ${i + 2}`}
                                        fill
                                        className="object-cover"
                                        sizes="128px"
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Details */}
                <div className="lg:col-span-2 space-y-5">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            {category && (
                                <Badge variant="secondary" className="text-xs">
                                    {category.icon} {category.name}
                                </Badge>
                            )}
                            <Badge variant="secondary" className="text-xs capitalize">
                                {product.condition}
                            </Badge>
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                            {product.title}
                        </h1>
                        <p className="mt-3 text-3xl font-extrabold text-primary">
                            {formatPrice(product.price)}
                        </p>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {product.location}
                        </span>
                        <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(product.createdAt).toLocaleDateString("es-CO", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                            })}
                        </span>
                    </div>

                    <Separator />

                    {/* Description */}
                    <div>
                        <h2 className="text-sm font-semibold text-foreground mb-2">Descripción</h2>
                        <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                            {product.description}
                        </p>
                    </div>

                    <Separator />

                    {/* Seller card */}
                    <Card className="border-border/50">
                        <CardContent className="p-4">
                            <div className="flex items-center gap-3">
                                <Avatar className="h-12 w-12">
                                    <AvatarImage src={product.seller.avatar} alt={product.seller.name} />
                                    <AvatarFallback>
                                        {product.seller.name.charAt(0)}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex-1 min-w-0">
                                    <p className="font-semibold text-foreground truncate">
                                        {product.seller.name}
                                    </p>
                                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                                        <MapPin className="h-3 w-3" />
                                        {product.seller.location}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Miembro desde{" "}
                                        {new Date(product.seller.memberSince).toLocaleDateString("es-CO", {
                                            month: "long",
                                            year: "numeric",
                                        })}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Action buttons */}
                    <div className="space-y-3">
                        <Button size="lg" className="w-full gap-2 text-base font-semibold shadow-lg shadow-primary/20">
                            <MessageCircle className="h-5 w-5" />
                            Contactar vendedor
                        </Button>
                        {product.seller.phone && (
                            <Button
                                variant="outline"
                                size="lg"
                                className="w-full gap-2"
                            >
                                <Phone className="h-4 w-4" />
                                {product.seller.phone}
                            </Button>
                        )}
                        <div className="flex gap-2">
                            <Button variant="ghost" size="sm" className="flex-1 gap-1.5 text-muted-foreground">
                                <Share2 className="h-4 w-4" />
                                Compartir
                            </Button>
                            <Button variant="ghost" size="sm" className="flex-1 gap-1.5 text-muted-foreground">
                                <Shield className="h-4 w-4" />
                                Reportar
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
