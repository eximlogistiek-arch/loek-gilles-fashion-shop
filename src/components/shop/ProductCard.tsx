'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Plus } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
    product: {
        _id: string;
        name: string;
        slug?: { current: string };
        price: number;
        image?: string;
        categories?: string[];
        description?: string;
    };
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const { addToCart } = useCart();

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart({
            _id: product._id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
        });
    };

    return (
        <div className="group relative transition-all">
            <div className="aspect-[3/4] w-full overflow-hidden rounded-md bg-gray-100 relative">
                {product.image ? (
                    <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="h-full w-full flex items-center justify-center text-gray-400">
                        No Image
                    </div>
                )}
                {/* Quick Add Button - visible on hover */}
                <div className="absolute bottom-4 right-4 opacity-0 transition-opacity group-hover:opacity-100">
                    <Button size="icon" className="rounded-full shadow-lg" onClick={handleAddToCart}>
                        <Plus className="h-5 w-5" />
                        <span className="sr-only">Add to Cart</span>
                    </Button>
                </div>
            </div>
            <div className="mt-4 flex justify-between">
                <div>
                    <h3 className="text-sm font-medium text-gray-900">
                        <Link href={`/product/${product.slug?.current || product._id}`}>
                            <span aria-hidden="true" className="absolute inset-0" />
                            {product.name}
                        </Link>
                    </h3>
                    {product.categories && product.categories.length > 0 && (
                        <p className="mt-1 text-sm text-gray-500 capitalize">{product.categories[0]}</p>
                    )}
                </div>
                <p className="text-sm font-medium text-gray-900">€{product.price.toFixed(2)}</p>
            </div>
        </div>
    );
};

export default ProductCard;
