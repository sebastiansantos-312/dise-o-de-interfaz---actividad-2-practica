import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t border-border/60 bg-muted/30">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 group">
                            <ShoppingBag className="h-6 w-6 text-primary" />
                            <span className="text-lg font-bold bg-gradient-to-r from-primary to-[oklch(0.55_0.22_290)] bg-clip-text text-transparent">
                                Mercado
                            </span>
                        </Link>
                        <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-xs">
                            La forma más fácil de comprar y vender en tu ciudad. Publica gratis y conecta con miles de compradores.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-sm font-semibold text-foreground mb-3">Explorar</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>
                                <Link href="/" className="hover:text-primary transition-colors">
                                    Inicio
                                </Link>
                            </li>
                            <li>
                                <Link href="/publicar" className="hover:text-primary transition-colors">
                                    Publicar producto
                                </Link>
                            </li>
                            <li>
                                <Link href="/" className="hover:text-primary transition-colors">
                                    Categorías
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-semibold text-foreground mb-3">Soporte</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>
                                <Link href="/" className="hover:text-primary transition-colors">
                                    Centro de ayuda
                                </Link>
                            </li>
                            <li>
                                <Link href="/" className="hover:text-primary transition-colors">
                                    Seguridad
                                </Link>
                            </li>
                            <li>
                                <Link href="/" className="hover:text-primary transition-colors">
                                    Términos y condiciones
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-semibold text-foreground mb-3">Mi cuenta</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>
                                <Link href="/login" className="hover:text-primary transition-colors">
                                    Iniciar sesión
                                </Link>
                            </li>
                            <li>
                                <Link href="/registro" className="hover:text-primary transition-colors">
                                    Crear cuenta
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-10 border-t border-border/60 pt-6 text-center text-xs text-muted-foreground">
                    © {new Date().getFullYear()} Mercado. Todos los derechos reservados.
                </div>
            </div>
        </footer>
    );
}
