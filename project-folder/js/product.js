
import { Storage } from "./storage.js";

export class Product {
    constructor({ id = null, name, category, price, weight, ingredients, photo, createdAt = null }) {
        this.id = id ?? Date.now();
        this.name = name;
        this.category = category;
        this.price = Number(price);
        this.weight = weight;
        this.ingredients = ingredients;
        this.photo = photo;
        this.createdAt = createdAt ?? Date.now();
    }

    static all = [];

    static loadAll() {
        const raw = Storage.load();
        Product.all = raw.map(r => new Product(r));
    }

    static saveAll() {
        Storage.save(Product.all);
    }

    static add(data) {
        const p = new Product(data);
        Product.all.unshift(p); 
        Product.saveAll();
        return p;
    }

    static update(id, data) {
        const idx = Product.all.findIndex(x => x.id === id);
        if (idx === -1) return null;
        const existing = Product.all[idx];
        const updated = new Product({ ...existing, ...data, id: existing.id, createdAt: existing.createdAt });
        Product.all[idx] = updated;
        Product.saveAll();
        return updated;
    }

    static remove(id) {
        Product.all = Product.all.filter(x => x.id !== id);
        Product.saveAll();
    }

    static find(id) {
        return Product.all.find(x => x.id === id) || null;
    }
}
