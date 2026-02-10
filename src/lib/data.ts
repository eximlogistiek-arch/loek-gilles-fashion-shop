export interface Product {
    id: string;
    name: string;
    price: number;
    category: 'men' | 'women' | 'accessories';
    image: string;
    colors: string[];
    sizes: string[];
    description: string;
}

// Lijst is nu leeg zoals gevraagd. Jullie kunnen deze zelf vullen.
export const products: Product[] = [];
