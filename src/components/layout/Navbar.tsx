'use client';

import Link from 'next/link';
import Container from '@/components/ui/Container';
import { ShoppingBag, Menu, Search } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/context/CartContext';
import CartDrawer from '../shop/CartDrawer';

const Navbar = () => {
    const { totalItems, setIsOpen } = useCart();

    return (
        <div className="border-b border-gray-100 bg-white sticky top-0 z-50">
            <Container>
                <div className="flex h-16 items-center justify-between">
                    {/* Mobile Menu & Logo */}
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" className="md:hidden">
                            <Menu className="h-5 w-5" />
                        </Button>
                        <Link href="/" className="text-xl font-bold tracking-tight uppercase">
                            MODA
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
                        <Link href="/shop" className="hover:text-gray-600 transition-colors">
                            All Products
                        </Link>
                        <Link href="/shop/men" className="hover:text-gray-600 transition-colors">
                            Men
                        </Link>
                        <Link href="/shop/women" className="hover:text-gray-600 transition-colors">
                            Women
                        </Link>
                        <Link href="/shop/accessories" className="hover:text-gray-600 transition-colors">
                            Accessories
                        </Link>
                    </nav>

                    {/* Icons */}
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon">
                            <Search className="h-5 w-5" />
                            <span className="sr-only">Search</span>
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="relative"
                            onClick={() => setIsOpen(true)}
                        >
                            <ShoppingBag className="h-5 w-5" />
                            {totalItems > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[10px] text-white">
                                    {totalItems}
                                </span>
                            )}
                            <span className="sr-only">Cart</span>
                        </Button>
                    </div>
                </div>
            </Container>
            <CartDrawer />
        </div>
    );
};

export default Navbar;
