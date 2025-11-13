"use client"

import { TaskForm } from "@/components/task-form";
import { TaskList } from "@/components/task-list";
import { Button } from "@/components/ui/button";
import { Task } from "@/lib/models";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";

export default function DashboardPage() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        fetchTasks();
    }, []);

    async function fetchTasks() {
        try {
            const response = await fetch("/api/tasks");
            if (response.status === 401) {
                redirect("/login");
                return;
            }
            if (!response.ok) throw new Error("Failed to fetch tasks");
            const data = await response.json();
            setTasks(data);
        } catch (error) {
            console.error("Error fetching tasks:", error);
        } finally {
            setIsLoading(false);
        }
    }

    async function handleCreateTask(data: {
        title: string;
        description: string;
        priority: string;
        dueDate: string;
    }) {
        setIsSubmitting(true);
        try {
            const response = await fetch("/api/tasks", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || "Failed to create task");
            }

            await fetchTasks();
        } finally {
            setIsSubmitting(false);
        }
    }

    async function handleUpdateTask(id: string, data: Partial<Task>) {
        try {
            const response = await fetch(`/api/tasks/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (!response.ok) throw new Error("Failed to update task");
            await fetchTasks();
        } catch (error) {
            console.error("Error updating task:", error);
        }
    }

    async function handleDeleteTask(id: string) {
        try {
            const response = await fetch(`/api/tasks/${id}`, {
                method: "DELETE",
            });

            if (!response.ok) throw new Error("Failed to delete task");
            await fetchTasks();
        } catch (error) {
            console.error("Error deleting task:", error);
        }
    }

    async function handleLogout() {
        await fetch("/api/auth/logout", { method: "POST" });
        redirect("/login");
    }

    return (
        <main className="min-h-screen bg-background p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">Task Tracker</h1>
                    <Button
                        onClick={handleLogout}
                        variant="outline"
                        className="text-destructive hover:text-destructive bg-transparent"
                    >
                        Log Out
                    </Button>
                </div>

                <TaskForm
                    onSubmit={handleCreateTask}
                    isLoading={isSubmitting}
                />

                {isLoading ? (
                    <div className="text-center py-12">
                        <p className="text-muted-foreground">
                            Loading tasks...
                        </p>
                    </div>
                ) : (
                    <TaskList
                        tasks={tasks}
                        onUpdate={handleUpdateTask}
                        onDelete={handleDeleteTask}
                        isLoading={isSubmitting}
                    />
                )}
            </div>
        </main>
    );
}
