import { Task } from "@/lib/models";
import { Card } from "./ui/card";
import { Button } from "./ui/button";

interface TaskListProps {
    tasks: Task[];
    onUpdate: (id: string, data: Partial<Task>) => Promise<void>;
    onDelete: (id: string) => Promise<void>;
    isLoading?: boolean;
}

export function TaskList({
    tasks,
    onUpdate,
    onDelete,
    isLoading,
}: TaskListProps) {
    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case "high":
                return "text-destructive";
            case "medium":
                return "text-accent";
            case "low":
                return "text-muted-foreground";
            default:
                return "";
        }
    };

    const formatDate = (date?: Date | string) => {
        if (!date) return "";
        const d = new Date(date);
        return d.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        });
    };

    if (tasks.length === 0) {
        return (
            <Card className="p-8 text-center">
                <p className="text-muted-foreground">
                    No tasks yet. Create one to get started!
                </p>
            </Card>
        );
    }

    return (
        <div className="space-y-3">
            {tasks.map((task) => (
                <Card
                    key={task._id?.toString()}
                    className="p-4 hover:bg-card/80 transition-colors"
                >
                    <div className="flex items-start gap-4">
                        <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={(e) =>
                                onUpdate(task._id?.toString() || "", {
                                    ...task,
                                    completed: e.target.checked,
                                })
                            }
                            className="mt-1 w-5 h-5 accent-primary"
                            disabled={isLoading}
                        />

                        <div className="flex-1">
                            <h3
                                className={`font-medium ${
                                    task.completed
                                        ? "line-through text-muted-foreground"
                                        : ""
                                }`}
                            >
                                {task.title}
                            </h3>
                            {task.description && (
                                <p className="text-sm text-muted-foreground mt-1">
                                    {task.description}
                                </p>
                            )}
                            <div className="flex items-center gap-4 mt-2 text-xs">
                                <span
                                    className={`font-semibold ${getPriorityColor(
                                        task.priority
                                    )}`}
                                >
                                    {task.priority.charAt(0).toUpperCase() +
                                        task.priority.slice(1)}
                                </span>
                                {task.dueDate && (
                                    <span className="text-muted-foreground">
                                        Due: {formatDate(task.dueDate)}
                                    </span>
                                )}
                            </div>
                        </div>

                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onDelete(task._id?.toString() || "")}
                            disabled={isLoading}
                            className="text-destructive hover:text-destructive"
                        >
                            Delete
                        </Button>
                    </div>
                </Card>
            ))}
        </div>
    );
}
