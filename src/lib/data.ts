import { Category, Product, User } from "./types";

export const categories: Category[] = [
    { id: "1", name: "Tecnología", icon: "💻", slug: "tecnologia" },
    { id: "2", name: "Vehículos", icon: "🚗", slug: "vehiculos" },
    { id: "3", name: "Hogar", icon: "🏠", slug: "hogar" },
    { id: "4", name: "Moda", icon: "👗", slug: "moda" },
    { id: "5", name: "Deportes", icon: "⚽", slug: "deportes" },
    { id: "6", name: "Electrodomésticos", icon: "🔌", slug: "electrodomesticos" },
    { id: "7", name: "Libros", icon: "📚", slug: "libros" },
    { id: "8", name: "Mascotas", icon: "🐾", slug: "mascotas" },
];

const sellers: User[] = [
    {
        id: "u1",
        name: "María García",
        avatar: "https://picsum.photos/seed/seller1/100/100",
        location: "Bogotá, Colombia",
        memberSince: "2023-03-15",
        phone: "+57 300 123 4567",
    },
    {
        id: "u2",
        name: "Carlos Rodríguez",
        avatar: "https://picsum.photos/seed/seller2/100/100",
        location: "Medellín, Colombia",
        memberSince: "2022-11-20",
        phone: "+57 311 987 6543",
    },
    {
        id: "u3",
        name: "Laura Martínez",
        avatar: "https://picsum.photos/seed/seller3/100/100",
        location: "Cali, Colombia",
        memberSince: "2024-01-08",
    },
    {
        id: "u4",
        name: "Andrés López",
        avatar: "https://picsum.photos/seed/seller4/100/100",
        location: "Barranquilla, Colombia",
        memberSince: "2023-07-22",
        phone: "+57 315 456 7890",
    },
];

export const products: Product[] = [
    {
        id: "1",
        title: "MacBook Pro M3 14\" — Como nuevo",
        description:
            "MacBook Pro con chip M3, 16GB RAM, 512GB SSD. Comprado hace 6 meses, en perfecto estado. Incluye cargador original y caja. Ideal para desarrollo de software o diseño gráfico. Batería con 98% de salud.",
        price: 6500000,
        currency: "COP",
        images: [
            "https://picsum.photos/seed/macbook1/800/600",
            "https://picsum.photos/seed/macbook2/800/600",
            "https://picsum.photos/seed/macbook3/800/600",
        ],
        categoryId: "1",
        location: "Bogotá",
        condition: "usado",
        seller: sellers[0],
        createdAt: "2025-02-20",
        featured: true,
    },
    {
        id: "2",
        title: "iPhone 15 Pro 256GB Titanio Natural",
        description:
            "iPhone 15 Pro en color Titanio Natural, 256GB. Libre de operador. Viene con todos los accesorios originales, funda Spigen y protector de pantalla instalado. Sin rayones ni golpes.",
        price: 4200000,
        currency: "COP",
        images: [
            "https://picsum.photos/seed/iphone1/800/600",
            "https://picsum.photos/seed/iphone2/800/600",
        ],
        categoryId: "1",
        location: "Medellín",
        condition: "usado",
        seller: sellers[1],
        createdAt: "2025-02-18",
        featured: true,
    },
    {
        id: "3",
        title: "Bicicleta de Ruta Specialized Allez",
        description:
            "Bicicleta de ruta Specialized Allez talla 54. Marco de aluminio, grupo Shimano Claris. Perfecta para quien quiere iniciarse en el ciclismo de ruta. Incluye pedales y luces.",
        price: 2800000,
        currency: "COP",
        images: [
            "https://picsum.photos/seed/bici1/800/600",
            "https://picsum.photos/seed/bici2/800/600",
        ],
        categoryId: "5",
        location: "Bogotá",
        condition: "usado",
        seller: sellers[2],
        createdAt: "2025-02-15",
        featured: true,
    },
    {
        id: "4",
        title: "Sofá Seccional 3 Puestos Gris",
        description:
            "Sofá seccional en forma de L, tapizado en tela gris oscuro. Muy cómodo y en excelente estado. Medidas: 2.50m x 1.80m. Se entrega desarmado para facilitar transporte.",
        price: 1500000,
        currency: "COP",
        images: [
            "https://picsum.photos/seed/sofa1/800/600",
            "https://picsum.photos/seed/sofa2/800/600",
        ],
        categoryId: "3",
        location: "Cali",
        condition: "usado",
        seller: sellers[3],
        createdAt: "2025-02-22",
        featured: true,
    },
    {
        id: "5",
        title: "PlayStation 5 + 2 Controles + 5 Juegos",
        description:
            "PS5 versión disco con 2 controles DualSense (blanco y negro). Incluye Spider-Man 2, God of War Ragnarök, FIFA 25, The Last of Us Part I y Horizon Forbidden West. Todo en perfecto estado.",
        price: 2200000,
        currency: "COP",
        images: [
            "https://picsum.photos/seed/ps5a/800/600",
            "https://picsum.photos/seed/ps5b/800/600",
        ],
        categoryId: "1",
        location: "Barranquilla",
        condition: "usado",
        seller: sellers[0],
        createdAt: "2025-02-10",
        featured: true,
    },
    {
        id: "6",
        title: "Chaqueta de Cuero Genuino — Talla M",
        description:
            "Chaqueta de cuero genuino color negro, talla M. Marca artesanal colombiana. Solo se usó 3 veces. Interior forrado en seda. Perfecta para clima frío o para un look elegante.",
        price: 450000,
        currency: "COP",
        images: [
            "https://picsum.photos/seed/jacket1/800/600",
            "https://picsum.photos/seed/jacket2/800/600",
        ],
        categoryId: "4",
        location: "Bogotá",
        condition: "usado",
        seller: sellers[1],
        createdAt: "2025-02-25",
        featured: false,
    },
    {
        id: "7",
        title: "Lavadora Samsung 19kg Carga Superior",
        description:
            "Lavadora Samsung de 19kg con tecnología Wobble. Funciona perfectamente, sin ruidos. Se vende por mudanza. Incluye manual y mangueras. Garantía vigente hasta julio 2025.",
        price: 950000,
        currency: "COP",
        images: [
            "https://picsum.photos/seed/washer1/800/600",
            "https://picsum.photos/seed/washer2/800/600",
        ],
        categoryId: "6",
        location: "Medellín",
        condition: "usado",
        seller: sellers[2],
        createdAt: "2025-02-19",
        featured: true,
    },
    {
        id: "8",
        title: "Toyota Corolla 2022 Automático",
        description:
            "Toyota Corolla 2022, versión SE, automático. 25.000 km recorridos. Único dueño, siempre en concesionario. Color gris plata. SOAT y tecnicomecánica al día. Se acepta vehículo como parte de pago.",
        price: 85000000,
        currency: "COP",
        images: [
            "https://picsum.photos/seed/toyota1/800/600",
            "https://picsum.photos/seed/toyota2/800/600",
            "https://picsum.photos/seed/toyota3/800/600",
        ],
        categoryId: "2",
        location: "Bogotá",
        condition: "usado",
        seller: sellers[3],
        createdAt: "2025-02-23",
        featured: true,
    },
    {
        id: "9",
        title: "Colección Completa Harry Potter — Español",
        description:
            "Los 7 libros de Harry Potter en español, edición Salamandra de tapa blanda. En muy buen estado, sin rayaduras ni hojas dobladas. Perfecto para regalar o para fans de la saga.",
        price: 180000,
        currency: "COP",
        images: ["https://picsum.photos/seed/hp1/800/600"],
        categoryId: "7",
        location: "Cali",
        condition: "usado",
        seller: sellers[0],
        createdAt: "2025-02-17",
        featured: false,
    },
    {
        id: "10",
        title: "Monitor LG UltraWide 34\" Curvo",
        description:
            "Monitor LG UltraWide 34\" curvo, resolución WQHD 3440x1440. 75Hz, HDR10, USB-C con carga de 60W. Ideal para productividad y diseño. Incluye cable HDMI, DisplayPort y USB-C.",
        price: 1800000,
        currency: "COP",
        images: [
            "https://picsum.photos/seed/monitor1/800/600",
            "https://picsum.photos/seed/monitor2/800/600",
        ],
        categoryId: "1",
        location: "Bogotá",
        condition: "usado",
        seller: sellers[1],
        createdAt: "2025-02-21",
        featured: true,
    },
    {
        id: "11",
        title: "Tenis Nike Air Max 90 — Talla 42",
        description:
            "Nike Air Max 90 en colorway blanco/gris/infrared. Talla 42 (US 9). Nuevos, nunca usados. Se venden porque no era la talla correcta. Con caja original.",
        price: 380000,
        currency: "COP",
        images: [
            "https://picsum.photos/seed/nike1/800/600",
            "https://picsum.photos/seed/nike2/800/600",
        ],
        categoryId: "5",
        location: "Medellín",
        condition: "nuevo",
        seller: sellers[2],
        createdAt: "2025-02-24",
        featured: false,
    },
    {
        id: "12",
        title: "Mesa de Comedor Rústica 6 Puestos",
        description:
            "Mesa de comedor en madera maciza de pino con acabado rústico. 6 puestos. Medidas: 1.80m x 0.90m. Las sillas NO están incluidas. Perfecta para comedores con estilo campestre.",
        price: 750000,
        currency: "COP",
        images: [
            "https://picsum.photos/seed/mesa1/800/600",
            "https://picsum.photos/seed/mesa2/800/600",
        ],
        categoryId: "3",
        location: "Barranquilla",
        condition: "usado",
        seller: sellers[3],
        createdAt: "2025-02-16",
        featured: false,
    },
];

export function getProductById(id: string): Product | undefined {
    return products.find((p) => p.id === id);
}

export function getFeaturedProducts(): Product[] {
    return products.filter((p) => p.featured);
}

export function getProductsByCategory(categoryId: string): Product[] {
    return products.filter((p) => p.categoryId === categoryId);
}

export function getCategoryById(id: string): Category | undefined {
    return categories.find((c) => c.id === id);
}

export function formatPrice(price: number): string {
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(price);
}
