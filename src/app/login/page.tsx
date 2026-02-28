"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function LoginPage() {
    return (
        <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
            <Card className="w-full max-w-md shadow-xl shadow-primary/5 border-border/50">
                <CardHeader className="text-center pb-2">
                    <Link href="/" className="inline-flex items-center justify-center gap-2 mb-4">
                        <ShoppingBag className="h-8 w-8 text-primary" />
                        <span className="text-2xl font-bold bg-gradient-to-r from-primary to-[oklch(0.55_0.22_290)] bg-clip-text text-transparent">
                            Mercado
                        </span>
                    </Link>
                    <h1 className="text-xl font-bold text-foreground">Bienvenido de vuelta</h1>
                    <p className="text-sm text-muted-foreground">
                        Inicia sesión para gestionar tus publicaciones
                    </p>
                </CardHeader>

                <CardContent className="space-y-5 pt-2">
                    <form
                        onSubmit={(e) => e.preventDefault()}
                        className="space-y-4"
                    >
                        <div className="space-y-2">
                            <Label htmlFor="email">Correo electrónico</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="tu@correo.com"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="password">Contraseña</Label>
                                <Link
                                    href="/"
                                    className="text-xs text-primary hover:underline"
                                >
                                    ¿Olvidaste tu contraseña?
                                </Link>
                            </div>
                            <Input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                        <Button type="submit" size="lg" className="w-full font-semibold shadow-lg shadow-primary/20">
                            Iniciar sesión
                        </Button>
                    </form>

                    <div className="relative">
                        <Separator />
                        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-3 text-xs text-muted-foreground">
                            o
                        </span>
                    </div>

                    <Button variant="outline" size="lg" className="w-full">
                        Continuar con Google
                    </Button>

                    <p className="text-center text-sm text-muted-foreground">
                        ¿No tienes cuenta?{" "}
                        <Link href="/registro" className="font-medium text-primary hover:underline">
                            Regístrate gratis
                        </Link>
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
