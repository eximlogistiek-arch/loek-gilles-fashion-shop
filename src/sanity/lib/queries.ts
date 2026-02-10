import { groq } from 'next-sanity';

export const PRODUCTS_QUERY = groq`*[_type == "product"] | order(_createdAt desc) {
  _id,
  name,
  slug,
  price,
  "image": images[0].asset->url,
  categories,
  sizes,
  description
}`;
