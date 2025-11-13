"use client";

import React from "react";
import { toast as sonnerToast, Toaster } from "sonner";

// Define toast variants
type ToastVariant = "default" | "destructive";

// Define the toast props
interface ToastProps {
    title?: React.ReactNode;
    description?: React.ReactNode;
    variant?: ToastVariant;
    action?: React.ReactNode;
    [key: string]: any;
}

// Core toast function
export function toast({
    title,
    description,
    variant = "default",
    action,
    ...props
}: ToastProps) {
    const message = (
        <div className="flex flex-col gap-1">
            {title && <div className="font-semibold">{title}</div>}
            {description && (
                <div className="text-sm opacity-90">{description}</div>
            )}
        </div>
    );

    let toastId: string | number;

    if (variant === "destructive") {
        toastId = sonnerToast.error(message, {
            ...props,
            action,
        });
    } else {
        toastId = sonnerToast(message, {
            ...props,
            action,
        });
    }

    return {
        id: toastId.toString(),
        dismiss: () => sonnerToast.dismiss(toastId),
        update: (updateProps: ToastProps) => {
            sonnerToast.dismiss(toastId);
            return toast(updateProps);
        },
    };
}

// Hook for convenience (so usage feels like Shadcn’s useToast)
export function useToast() {
    return {
        toast,
        dismiss: (toastId?: string | number) => {
            if (toastId !== undefined) sonnerToast.dismiss(toastId);
            else sonnerToast.dismiss();
        },
    };
}

// Direct accessors
export const toastSuccess = (
    message: string | React.ReactNode,
    options?: any
) => sonnerToast.success(message, options);

export const toastError = (message: string | React.ReactNode, options?: any) =>
    sonnerToast.error(message, options);

export const toastInfo = (message: string | React.ReactNode, options?: any) =>
    sonnerToast.info(message, options);

export const toastWarning = (
    message: string | React.ReactNode,
    options?: any
) => sonnerToast.warning(message, options);

// Promise variant passthrough
export const toastPromise = sonnerToast.promise;

// Optional toaster component (use once in your layout)
export const ToastProvider = Toaster;
