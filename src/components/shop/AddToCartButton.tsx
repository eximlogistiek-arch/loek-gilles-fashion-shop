'use client';

import { Button } from "@/components/ui/Button";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface AddToCartButtonProps {
    product: {
        _id: string;
        name: string;
        price: number;
        image?: string;
    };
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
    const { addToCart } = useCart();

    return (
        <Button
            size="lg"
            className="w-full h-14 text-lg font-bold bg-black text-white hover:bg-slate-900 rounded-full flex items-center justify-center gap-2"
            onClick={() => addToCart({
                _id: product._id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            })}
        >
            <ShoppingBag className="h-5 w-5" />
            In winkelwagen
        </Button>
    );
}
