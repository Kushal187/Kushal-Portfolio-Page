// src/js/utils.js
export const qs = (selector, root = document) => root.querySelector(selector);

export const wrapIndex = (index, length) => {
    if (length <= 0) return 0;
    return (index + length) % length;
};

export const safeWriteClipboard = async (text) => {
    try {
        if (!navigator.clipboard) throw new Error("Clipboard API not available");
        await navigator.clipboard.writeText(text);
        return { ok: true };
    } catch (err) {
        return { ok: false, error: err };
    }
};
