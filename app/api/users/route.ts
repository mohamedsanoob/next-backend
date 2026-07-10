import { NextResponse } from "next/server";

let users = [
    {
        id: 1,
        name: "John Doe"
    },
    {
        id: 2,
        name: "Jane Doe"
    }
]

export async function GET(request: Request) {
    try {
        return NextResponse.json(users, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }

}

export async function POST(request: Request) {
    try {
        const { name } = await request.json();
        const newUser = {
            id: Date.now(),
            name
        }
        users.push(newUser);
        return NextResponse.json(newUser, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Invalid Payload" }, { status: 400 });
    }

}

export async function DELETE(request: Request) {
    try {
        const { id } = await request.json();
        users = users.filter((user: any) => user.id !== id);

        return NextResponse.json({ success: true }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }

}