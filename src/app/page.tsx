import Container from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import ProductCard from "@/components/shop/ProductCard";
import { client } from "@/sanity/lib/client";
import { PRODUCTS_QUERY } from "@/sanity/lib/queries";

export default async function Home() {
  const products = await client.fetch(PRODUCTS_QUERY);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-60 mix-blend-overlay" />
        <div className="absolute inset-0 bg-black/40" />

        <Container className="relative flex h-full items-center justify-center text-center">
          <div className="space-y-6 max-w-3xl">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Redefining Modern Elegance
            </h1>
            <p className="mx-auto max-w-xl text-lg text-slate-200 sm:text-xl">
              Discover the new collection. Timeless pieces designed for the contemporary wardrobe.
            </p>
            <div className="flex justify-center gap-4">
              <Button size="lg" asChild className="bg-white text-black hover:bg-white/90">
                <Link href="/shop/women">Shop Women</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-white border-white hover:bg-white/20 hover:text-white">
                <Link href="/shop/men">Shop Men</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Featured Section */}
      <section className="py-24 bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">New Arrivals</h2>
            <p className="mt-4 text-slate-500">The latest pieces fresh from our studio.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.length > 0 ? (
              products.slice(0, 4).map((product: any) => (
                <ProductCard key={product._id} product={product} />
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                <p>Nog geen producten toegevoegd.</p>
                <p className="text-sm mt-2">Jullie kunnen hier zelf producten plaatsen via de /studio.</p>
              </div>
            )}
          </div>

          <div className="mt-12 text-center">
            <Button variant="link" asChild>
              <Link href="/shop/all">Bekijk Alle Producten &rarr;</Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
