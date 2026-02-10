import Container from '@/components/ui/Container';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 py-12 mt-auto">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-lg font-bold uppercase tracking-tight mb-4">MODA</h3>
                        <p className="text-sm text-gray-500 max-w-xs">
                            Defining modern fashion with sustainable materials and timeless design.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-medium mb-4">Shop</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><a href="#" className="hover:text-black">New Arrivals</a></li>
                            <li><a href="#" className="hover:text-black">Men</a></li>
                            <li><a href="#" className="hover:text-black">Women</a></li>
                            <li><a href="#" className="hover:text-black">Accessories</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-medium mb-4">Support</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><a href="#" className="hover:text-black">Shipping & Returns</a></li>
                            <li><a href="#" className="hover:text-black">Size Guide</a></li>
                            <li><a href="#" className="hover:text-black">FAQ</a></li>
                            <li><a href="#" className="hover:text-black">Contact Us</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-medium mb-4">Stay in the loop</h4>
                        <form className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 rounded-md border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-black transition-colors"
                                required
                            />
                            <button
                                type="submit"
                                className="bg-black text-white px-4 py-2 text-sm font-medium rounded-md hover:bg-gray-800 transition-colors"
                            >
                                Join
                            </button>
                        </form>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
                    <p>&copy; {new Date().getFullYear()} MODA Store. All rights reserved.</p>
                    <div className="flex gap-4">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </Container>
        </footer>
    );
};

export default Footer;
