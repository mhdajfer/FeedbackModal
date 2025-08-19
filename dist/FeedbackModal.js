import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
export const FeedbackModal = ({ isOpen, onClose, onSubmit, title = "Give Feedback", placeholder = "Write your feedback...", }) => {
    const [feedback, setFeedback] = useState("");
    if (!isOpen)
        return null;
    const handleSubmit = () => {
        if (feedback.trim()) {
            onSubmit(feedback);
            setFeedback("");
            onClose();
        }
    };
    return (_jsx("div", { className: "fixed inset-0 bg-black/50 flex items-center justify-center", children: _jsxs("div", { className: "bg-white p-4 rounded-lg w-96", children: [_jsx("h2", { className: "text-lg font-bold mb-2", children: title }), _jsx("textarea", { className: "w-full border p-2 rounded mb-4", rows: 4, value: feedback, onChange: (e) => setFeedback(e.target.value), placeholder: placeholder }), _jsxs("div", { className: "flex justify-end gap-2", children: [_jsx("button", { onClick: onClose, className: "px-3 py-1 bg-gray-200 rounded", children: "Cancel" }), _jsx("button", { onClick: handleSubmit, className: "px-3 py-1 bg-blue-500 text-white rounded", children: "Submit" })] })] }) }));
};
