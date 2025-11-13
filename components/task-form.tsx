"use client"

import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";

interface TaskFormProps {
    onSubmit: (data: {
        title: string;
        description: string;
        priority: string;
        dueDate: string;
    }) => Promise<void>;
    isLoading?: boolean;
}

export function TaskForm({ onSubmit, isLoading }: TaskFormProps) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("medium");
    const [dueDate, setDueDate] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");

        if (!title.trim()) {
            setError("Task title is required");
            return;
        }

        try {
            await onSubmit({ title, description, priority, dueDate });
            setTitle("");
            setDescription("");
            setPriority("medium");
            setDueDate("");
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Failed to create task"
            );
        }
    }

    return (
        <Card className="p-6 mb-6">
            <h2 className="text-lg font-semibold mb-4">Create New Task</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Title
                    </label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Enter task title"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">
                        Description
                    </label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Enter task description"
                        rows={3}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Priority
                        </label>
                        <select
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                            className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Due Date
                        </label>
                        <input
                            type="date"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                            className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>
                </div>

                {error && (
                    <div className="text-destructive text-sm">{error}</div>
                )}

                <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? "Creating..." : "Create Task"}
                </Button>
            </form>
        </Card>
    );
}
