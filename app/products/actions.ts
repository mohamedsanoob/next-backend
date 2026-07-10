'use server';

import { revalidatePath } from "next/cache";

let products = [
    {
        id: 1,
        name: "Product 1",
        price: 100
    },
    {
        id: 2,
        name: "Product 2",
        price: 200
    }
];

export async function getProducts() {
    return products;
}

export async function createProduct(name: string, price: number) {
    products.push({
        id: Date.now(),
        name,
        price
    });
    revalidatePath('/products');
    return "Product created successfully";
}

export async function deleteProduct(id: number) {
    products = products.filter((product) => product.id !== id);
    revalidatePath('/products');
}
