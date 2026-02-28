export interface Category {
    id: string;
    name: string;
    icon: string;
    slug: string;
}

export interface User {
    id: string;
    name: string;
    avatar: string;
    location: string;
    memberSince: string;
    phone?: string;
}

export interface Product {
    id: string;
    title: string;
    description: string;
    price: number;
    currency: string;
    images: string[];
    categoryId: string;
    location: string;
    condition: "nuevo" | "usado" | "reacondicionado";
    seller: User;
    createdAt: string;
    featured: boolean;
}
