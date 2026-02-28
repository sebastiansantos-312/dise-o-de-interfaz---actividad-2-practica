"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Menu, X, Plus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <Link href="/" className="flex shrink-0 items-center gap-2 group">
                    <ShoppingBag className="h-7 w-7 text-primary transition-transform group-hover:scale-110" />
                    <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-primary to-[oklch(0.55_0.22_290)] bg-clip-text text-transparent">
                        Mercado
                    </span>
                </Link>

                {/* Desktop search */}
                <div className="hidden flex-1 max-w-lg md:block">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Buscar productos, marcas y más..."
                            className="pl-10 bg-muted/50 border-transparent focus:border-primary/30 focus:bg-background transition-all"
                        />
                    </div>
                </div>

                {/* Desktop nav */}
                <nav className="hidden items-center gap-1 md:flex">
                    <Button variant="ghost" size="sm" asChild>
                        <Link href="/login">Iniciar sesión</Link>
                    </Button>
                    <Button variant="ghost" size="sm" asChild>
                        <Link href="/registro">Registrarse</Link>
                    </Button>
                    <Button size="sm" asChild className="ml-1 gap-1.5">
                        <Link href="/publicar">
                            <Plus className="h-4 w-4" />
                            Publicar producto
                        </Link>
                    </Button>
                </nav>

                {/* Mobile toggle */}
                <button
                    className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Menú"
                >
                    {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </div>

            {/* Mobile menu */}
            {mobileOpen && (
                <div className="border-t border-border/60 bg-background md:hidden animate-in slide-in-from-top-2 duration-200">
                    <div className="space-y-3 px-4 py-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Buscar productos..."
                                className="pl-10 bg-muted/50"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <Button variant="ghost" size="sm" asChild className="justify-start">
                                <Link href="/login" onClick={() => setMobileOpen(false)}>
                                    Iniciar sesión
                                </Link>
                            </Button>
                            <Button variant="ghost" size="sm" asChild className="justify-start">
                                <Link href="/registro" onClick={() => setMobileOpen(false)}>
                                    Registrarse
                                </Link>
                            </Button>
                            <Button size="sm" asChild className="mt-1 gap-1.5">
                                <Link href="/publicar" onClick={() => setMobileOpen(false)}>
                                    <Plus className="h-4 w-4" />
                                    Publicar producto
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
