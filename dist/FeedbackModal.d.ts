import React from "react";
export interface FeedbackModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (feedback: string) => void;
    title?: string;
    placeholder?: string;
}
export declare const FeedbackModal: React.FC<FeedbackModalProps>;
