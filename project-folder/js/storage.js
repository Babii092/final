
const KEY = "dishes_v1";

export const Storage = {
    save(items) {
        localStorage.setItem(KEY, JSON.stringify(items));
    },
    load() {
        try {
            const raw = localStorage.getItem(KEY);
            if (!raw) return [];
            return JSON.parse(raw);
        } catch (e) {
            console.error("Error reading storage", e);
            return [];
        }
    },
    clear() {
        localStorage.removeItem(KEY);
    }
};
