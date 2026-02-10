import Container from "@/components/ui/Container";
import { client } from "@/sanity/lib/client";
import { groq } from "next-sanity";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ShoppingBag, ChevronLeft } from "lucide-react";
import AddToCartButton from "@/components/shop/AddToCartButton";

interface ProductPageProps {
    params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
    const { slug } = await params;

    const query = groq`*[_type == "product" && (slug.current == $slug || _id == $slug)][0] {
    _id,
    name,
    price,
    description,
    "image": images[0].asset->url,
    categories,
    sizes,
    colors
  }`;

    const product = await client.fetch(query, { slug });

    if (!product) {
        return (
            <Container className="py-24 text-center">
                <h1 className="text-2xl font-bold">Product niet gevonden</h1>
                <Button asChild className="mt-4">
                    <Link href="/">Terug naar home</Link>
                </Button>
            </Container>
        );
    }

    return (
        <Container className="py-12 md:py-24">
            <Link href="/" className="flex items-center text-sm font-medium text-slate-500 hover:text-black mb-8">
                <ChevronLeft className="h-4 w-4 mr-1" />
                Terug naar collectie
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
                {/* Image Gallery */}
                <div className="aspect-[3/4] overflow-hidden rounded-xl bg-slate-100">
                    {product.image ? (
                        <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-cover object-center"
                        />
                    ) : (
                        <div className="flex items-center justify-center h-full text-slate-400">Geen afbeelding</div>
                    )}
                </div>

                {/* Product Details */}
                <div className="flex flex-col">
                    <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                        {product.name}
                    </h1>
                    <p className="mt-4 text-2xl font-bold text-slate-900">€{product.price.toFixed(2)}</p>

                    <div className="mt-8">
                        <h3 className="text-sm font-medium text-slate-900">Beschrijving</h3>
                        <div className="mt-2 text-base text-slate-600 prose prose-slate">
                            {product.description || "Geen beschrijving beschikbaar."}
                        </div>
                    </div>

                    {/* Sizes */}
                    {product.sizes && product.sizes.length > 0 && (
                        <div className="mt-8">
                            <h3 className="text-sm font-medium text-slate-900">Maat</h3>
                            <div className="mt-2 flex flex-wrap gap-2">
                                {product.sizes.map((size: string) => (
                                    <span key={size} className="px-4 py-2 border rounded-md text-sm font-medium">
                                        {size}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="mt-10 flex flex-col gap-4">
                        <AddToCartButton product={product} />
                    </div>

                    <div className="mt-10 border-t border-slate-200 pt-10 space-y-4">
                        <p className="text-sm text-slate-500 flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-green-500" />
                            Op voorraad - Direct leverbaar
                        </p>
                    </div>
                </div>
            </div>
        </Container>
    );
}
