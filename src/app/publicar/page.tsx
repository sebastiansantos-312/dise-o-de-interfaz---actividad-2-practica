"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ImagePlus, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { categories } from "@/lib/data";

export default function PublicarPage() {
    const [submitted, setSubmitted] = useState(false);

    if (submitted) {
        return (
            <div className="mx-auto max-w-lg px-4 py-20 text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h1 className="text-2xl font-bold text-foreground">¡Producto publicado!</h1>
                <p className="mt-2 text-muted-foreground">
                    Tu producto ya está visible para miles de compradores. Te notificaremos cuando alguien se interese.
                </p>
                <Button asChild className="mt-6">
                    <Link href="/">Volver al inicio</Link>
                </Button>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
            <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
            >
                <ArrowLeft className="h-4 w-4" />
                Volver al inicio
            </Link>

            <div className="mb-8">
                <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    Publicar producto
                </h1>
                <p className="mt-1 text-muted-foreground">
                    Completa los datos de tu producto. Es gratis y toma menos de 2 minutos.
                </p>
            </div>

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                }}
                className="space-y-6"
            >
                {/* Images */}
                <Card className="border-dashed border-2 border-border/80 bg-muted/30">
                    <CardContent className="flex flex-col items-center justify-center py-10 text-center">
                        <ImagePlus className="h-10 w-10 text-muted-foreground/60 mb-3" />
                        <p className="text-sm font-medium text-foreground">
                            Arrastra tus fotos aquí
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                            O haz clic para seleccionar. Máximo 5 fotos (JPG, PNG)
                        </p>
                        <Button type="button" variant="outline" size="sm" className="mt-4">
                            Seleccionar fotos
                        </Button>
                    </CardContent>
                </Card>

                {/* Details */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Datos del producto</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-5">
                        <div className="space-y-2">
                            <Label htmlFor="title">
                                Título del producto <span className="text-destructive">*</span>
                            </Label>
                            <Input
                                id="title"
                                placeholder='Ej: "iPhone 15 Pro 256GB como nuevo"'
                                required
                                maxLength={100}
                            />
                            <p className="text-xs text-muted-foreground">
                                Sé específico: incluye marca, modelo y estado.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="price">
                                    Precio (COP) <span className="text-destructive">*</span>
                                </Label>
                                <Input
                                    id="price"
                                    type="number"
                                    placeholder="Ej: 2500000"
                                    min={0}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="category">
                                    Categoría <span className="text-destructive">*</span>
                                </Label>
                                <Select required>
                                    <SelectTrigger id="category">
                                        <SelectValue placeholder="Selecciona una categoría" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map((cat) => (
                                            <SelectItem key={cat.id} value={cat.id}>
                                                {cat.icon} {cat.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="condition">
                                    Estado <span className="text-destructive">*</span>
                                </Label>
                                <Select required>
                                    <SelectTrigger id="condition">
                                        <SelectValue placeholder="Selecciona el estado" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="nuevo">Nuevo</SelectItem>
                                        <SelectItem value="usado">Usado</SelectItem>
                                        <SelectItem value="reacondicionado">Reacondicionado</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="location">
                                    Ubicación <span className="text-destructive">*</span>
                                </Label>
                                <Input
                                    id="location"
                                    placeholder="Ej: Bogotá, Colombia"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">
                                Descripción <span className="text-destructive">*</span>
                            </Label>
                            <Textarea
                                id="description"
                                placeholder="Describe tu producto con detalle: estado, accesorios incluidos, razón de venta..."
                                rows={5}
                                required
                                maxLength={1000}
                            />
                            <p className="text-xs text-muted-foreground">
                                Una buena descripción aumenta 3x la probabilidad de venta.
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Contact */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Datos de contacto</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-5">
                        <div className="space-y-2">
                            <Label htmlFor="phone">Teléfono / WhatsApp</Label>
                            <Input
                                id="phone"
                                type="tel"
                                placeholder="Ej: +57 300 123 4567"
                            />
                        </div>
                        <div className="flex items-start gap-2 p-3 rounded-lg bg-primary/5 border border-primary/10">
                            <Info className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                            <p className="text-xs text-muted-foreground">
                                Tu información de contacto solo será visible para compradores interesados.
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <Button type="submit" size="lg" className="w-full text-base font-semibold shadow-lg shadow-primary/20">
                    Publicar producto
                </Button>
            </form>
        </div>
    );
}
