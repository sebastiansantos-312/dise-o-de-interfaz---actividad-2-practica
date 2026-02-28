"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function HeroSection() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-primary via-[oklch(0.40_0.22_275)] to-[oklch(0.50_0.20_290)] py-20 sm:py-28 lg:py-32">
            {/* Decorative blobs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
                <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full bg-white/5 blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[oklch(0.55_0.22_290)]/10 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
                <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                    Encuentra lo que buscas,{" "}
                    <span className="bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
                        al mejor precio
                    </span>
                </h1>
                <p className="mt-4 text-lg text-white/75 sm:text-xl max-w-2xl mx-auto">
                    Miles de productos cerca de ti. Compra y vende de forma fácil, rápida y segura.
                </p>

                {/* Search bar */}
                <div className="mt-8 sm:mt-10 mx-auto max-w-xl">
                    <div className="flex gap-2 rounded-2xl bg-white/10 backdrop-blur-md p-2 ring-1 ring-white/20 shadow-2xl shadow-black/20 transition-all focus-within:ring-white/40 focus-within:bg-white/15">
                        <div className="relative flex-1">
                            <Search className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-white/50" />
                            <Input
                                type="search"
                                placeholder="¿Qué estás buscando?"
                                className="pl-11 h-12 border-0 bg-transparent text-white placeholder:text-white/40 focus-visible:ring-0 text-base"
                            />
                        </div>
                        <Button
                            size="lg"
                            className="h-12 px-6 rounded-xl bg-white text-primary font-semibold hover:bg-white/90 transition-all shadow-lg"
                        >
                            Buscar
                        </Button>
                    </div>
                </div>

                {/* Stats */}
                <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-white/60">
                    <div className="flex items-center gap-2">
                        <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span>+10.000 productos activos</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span>+5.000 vendedores verificados</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span>100% gratis</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
