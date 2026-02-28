import { HeroSection } from "@/components/hero-section";
import { CategoryPills } from "@/components/category-pills";
import { ProductCard } from "@/components/product-card";
import { getFeaturedProducts } from "@/lib/data";

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <>
      <HeroSection />
      <CategoryPills />

      {/* Featured products */}
      <section className="pb-16 pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Productos destacados
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Los más buscados esta semana
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
