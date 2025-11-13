import { connectToDatabase } from "@/lib/db";
import { hashPassword, createToken } from "@/lib/auth";
import { cookies } from "next/headers";

export async function POST(request: Request) {
    try {
        const { email, password, name } = await request.json();

        if (!email || !password || !name) {
            return Response.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const { db } = await connectToDatabase();
        const usersCollection = db.collection("users");

        const existingUser = await usersCollection.findOne({ email });
        if (existingUser) {
            return Response.json(
                { error: "User already exists" },
                { status: 409 }
            );
        }

        const hashedPassword = await hashPassword(password);
        const result = await usersCollection.insertOne({
            email,
            password: hashedPassword,
            name,
            createdAt: new Date(),
        });

        const token = createToken({
            userId: result.insertedId.toString(),
            email,
        });

        const cookieStore = await cookies();
        cookieStore.set("auth_token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60,
        });

        return Response.json(
            { success: true, userId: result.insertedId },
            { status: 201 }
        );
    } catch (error) {
        console.error("Registration error:", error);
        return Response.json({ error: "Registration failed" }, { status: 500 });
    }
}
