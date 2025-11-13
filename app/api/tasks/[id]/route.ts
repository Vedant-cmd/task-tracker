import { connectToDatabase } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { ObjectId } from "mongodb";

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = await getSessionUser();
        if (!user) {
            return Response.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { id } = await params;
        const { title, description, completed, priority, dueDate } =
            await request.json();

        const { db } = await connectToDatabase();
        const tasksCollection = db.collection("tasks");

        const result = await tasksCollection.updateOne(
            { _id: new ObjectId(id), userId: new ObjectId(user.userId) },
            {
                $set: {
                    title,
                    description,
                    completed,
                    priority,
                    dueDate: dueDate ? new Date(dueDate) : undefined,
                    updatedAt: new Date(),
                },
            }
        );

        if (result.matchedCount === 0) {
            return Response.json({ error: "Task not found" }, { status: 404 });
        }

        return Response.json({ success: true });
    } catch (error) {
        console.error("Error updating task:", error);
        return Response.json(
            { error: "Failed to update task" },
            { status: 500 }
        );
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = await getSessionUser();
        if (!user) {
            return Response.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { id } = await params;

        const { db } = await connectToDatabase();
        const tasksCollection = db.collection("tasks");

        const result = await tasksCollection.deleteOne({
            _id: new ObjectId(id),
            userId: new ObjectId(user.userId),
        });

        if (result.deletedCount === 0) {
            return Response.json({ error: "Task not found" }, { status: 404 });
        }

        return Response.json({ success: true });
    } catch (error) {
        console.error("Error deleting task:", error);
        return Response.json(
            { error: "Failed to delete task" },
            { status: 500 }
        );
    }
}
