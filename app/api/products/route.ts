import { NextResponse } from "next/server";

export async function GET(request: Request) {
    const products = [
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
    ]
    return NextResponse.json(products);
}

export async function POST(request: Request) {
    const {name, price} = await request.json();
    const product = {
        id: Date.now(),
        name,
        price
    }
    return NextResponse.json(product);
}

export async function PUT(request: Request) {
    const {id, name, price} = await request.json();
    const product = {
        id,
        name,
        price
    }
    return NextResponse.json(product);
}

export async function DELETE(request: Request) {
    const {id} = await request.json();
    const product = {
        id,
        name: "Product 1",
        price: 100
    }
    return NextResponse.json(product);
}