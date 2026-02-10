'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { X, ShoppingBag, Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

export default function CartDrawer() {
    const { cart, isOpen, setIsOpen, removeFromCart, updateQuantity, totalPrice } = useCart();

    return (
        <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
            <AnimatePresence>
                {isOpen && (
                    <Dialog.Portal forceMount>
                        <Dialog.Overlay asChild>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
                            />
                        </Dialog.Overlay>
                        <Dialog.Content asChild>
                            <motion.div
                                initial={{ x: '100%' }}
                                animate={{ x: 0 }}
                                exit={{ x: '100%' }}
                                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                                className="fixed right-0 top-0 z-50 h-full w-full max-w-md bg-white p-6 shadow-2xl flex flex-col"
                            >
                                <div className="flex items-center justify-between border-b pb-4">
                                    <Dialog.Title className="text-xl font-bold flex items-center gap-2">
                                        <ShoppingBag className="h-6 w-6" />
                                        Shopping Bag
                                    </Dialog.Title>
                                    <Dialog.Close asChild>
                                        <Button variant="ghost" size="icon" className="rounded-full">
                                            <X className="h-5 w-5" />
                                            <span className="sr-only">Close</span>
                                        </Button>
                                    </Dialog.Close>
                                </div>

                                <div className="mt-6 flex-1 overflow-y-auto space-y-6 pr-2">
                                    {cart.length === 0 ? (
                                        <div className="flex flex-col items-center justify-center h-64 text-slate-500">
                                            <ShoppingBag className="h-12 w-12 mb-4 opacity-20" />
                                            <p>Your bag is empty.</p>
                                            <Button variant="link" onClick={() => setIsOpen(false)} className="mt-2">
                                                Start Shopping
                                            </Button>
                                        </div>
                                    ) : (
                                        cart.map((item) => (
                                            <div key={`${item._id}-${item.size}`} className="flex gap-4">
                                                <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md bg-slate-100">
                                                    {item.image && (
                                                        <img
                                                            src={item.image}
                                                            alt={item.name}
                                                            className="h-full w-full object-cover"
                                                        />
                                                    )}
                                                </div>
                                                <div className="flex flex-1 flex-col">
                                                    <div className="flex justify-between text-base font-medium text-slate-900">
                                                        <h3>{item.name}</h3>
                                                        <p className="ml-4">€{(item.price * item.quantity).toFixed(2)}</p>
                                                    </div>
                                                    {item.size && (
                                                        <p className="mt-1 text-sm text-slate-500">Size: {item.size}</p>
                                                    )}
                                                    <div className="mt-4 flex flex-1 items-end justify-between text-sm">
                                                        <div className="flex items-center border rounded-md">
                                                            <button
                                                                onClick={() => updateQuantity(item._id, item.quantity - 1)}
                                                                className="p-1 hover:bg-slate-100 disabled:opacity-30"
                                                                disabled={item.quantity <= 1}
                                                            >
                                                                <Minus className="h-4 w-4" />
                                                            </button>
                                                            <span className="px-3 font-medium">{item.quantity}</span>
                                                            <button
                                                                onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                                                className="p-1 hover:bg-slate-100"
                                                            >
                                                                <Plus className="h-4 w-4" />
                                                            </button>
                                                        </div>
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="text-red-500 hover:text-red-600 hover:bg-red-50"
                                                            onClick={() => removeFromCart(item._id)}
                                                        >
                                                            <Trash2 className="h-4 w-4 mr-1" />
                                                            Remove
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>

                                {cart.length > 0 && (
                                    <div className="border-t pt-6 mt-auto space-y-4">
                                        <div className="flex justify-between text-base font-bold text-slate-900">
                                            <p>Subtotal</p>
                                            <p>€{totalPrice.toFixed(2)}</p>
                                        </div>
                                        <p className="mt-0.5 text-sm text-slate-500">
                                            Shipping and taxes calculated at checkout.
                                        </p>
                                        <div className="mt-6">
                                            <Button className="w-full h-12 text-lg font-bold bg-black text-white hover:bg-slate-900 rounded-full">
                                                Checkout
                                            </Button>
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        </Dialog.Content>
                    </Dialog.Portal>
                )}
            </AnimatePresence>
        </Dialog.Root>
    );
}
