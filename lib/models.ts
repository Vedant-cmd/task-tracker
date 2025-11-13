import type { ObjectId } from "mongodb";

export interface User {
    _id: ObjectId;
    email: string;
    password: string;
    name: string;
    createdAt: Date;
}

export interface Task {
    _id: ObjectId;
    userId: ObjectId;
    title: string;
    description: string;
    completed: boolean;
    priority: "low" | "medium" | "high";
    dueDate?: Date;
    createdAt: Date;
    updatedAt: Date;
}
