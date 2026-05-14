export interface product {
    id: number;
    name: string;
    price: number;
    description: string;
    image: string;
}

export const productsData: product[] = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 2999,
        description: "High-quality wireless headphones with noise cancellation.",
        image: "images/headphones.png"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 4999,
        description: "Feature-rich smartwatch with health tracking and notifications.",
        image: "images/smartwatch.png"
    },
    {
        id: 3,
        name: "Bluetooth Speaker",
        price: 1999,
        description: "Portable Bluetooth speaker with deep bass and long battery life.",
        image: "images/speaker.png"
    },
    {
        id: 4,
        name: "Gaming Mouse",
        price: 1499,
        description: "Ergonomic gaming mouse with customizable RGB lighting.",
        image: "images/mouse.png"
    },
    {
        id: 5,
        name: "Laptop Stand",
        price: 999,
        description: "Adjustable aluminum laptop stand for better posture.",
        image: "images/laptop-stand.png"
    },
    {
        id: 6,
        name: "Mechanical Keyboard",
        price: 3499,
        description: "Mechanical keyboard with tactile switches and backlight.",
        image: "images/keyboard.png"
    }
];

