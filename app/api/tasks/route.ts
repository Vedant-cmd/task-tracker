import { connectToDatabase } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { ObjectId } from "mongodb";

export async function GET() {
    try {
        const user = await getSessionUser();
        if (!user) {
            return Response.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { db } = await connectToDatabase();
        const tasksCollection = db.collection("tasks");

        const tasks = await tasksCollection
            .find({ userId: new ObjectId(user.userId) })
            .sort({ createdAt: -1 })
            .toArray();

        return Response.json(tasks);
    } catch (error) {
        console.error("Error fetching tasks:", error);
        return Response.json(
            { error: "Failed to fetch tasks" },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        const user = await getSessionUser();
        if (!user) {
            return Response.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { title, description, priority, dueDate } = await request.json();

        if (!title) {
            return Response.json(
                { error: "Title is required" },
                { status: 400 }
            );
        }

        const { db } = await connectToDatabase();
        const tasksCollection = db.collection("tasks");

        const result = await tasksCollection.insertOne({
            userId: new ObjectId(user.userId),
            title,
            description: description || "",
            completed: false,
            priority: priority || "medium",
            dueDate: dueDate ? new Date(dueDate) : undefined,
            createdAt: new Date(),
            updatedAt: new Date(),
        });

        return Response.json(
            { _id: result.insertedId, success: true },
            { status: 201 }
        );
    } catch (error) {
        console.error("Error creating task:", error);
        return Response.json(
            { error: "Failed to create task" },
            { status: 500 }
        );
    }
}
