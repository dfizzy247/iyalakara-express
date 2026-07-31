export interface Category {
  slug: string;
  name: string;
  description: string;
}

export interface Product {
  slug: string;
  categorySlug: string;
  name: string;
  description: string;
  /** Price in Nigerian Naira (whole units, no kobo). */
  price: number;
  /** Path under /public, e.g. "/images/akara/spicy-akaras.jpg". */
  image: string;
  featured?: boolean;
}
