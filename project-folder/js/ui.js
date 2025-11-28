
import { Product } from "./product.js";

const container = document.getElementById("productContainer");
const paginationEl = document.getElementById("pagination");

export const UI = {
    pageSize: 6,
    currentPage: 1,
    filters: {
        category: "",
        search: "",
        sort: "new-desc"
    },

    renderList() {
        let list = [...Product.all];

        if (this.filters.category) {
            list = list.filter(p => p.category === this.filters.category);
        }

        const q = this.filters.search.trim().toLowerCase();
        if (q) {
            list = list.filter(p => {
                return (
                    (p.name && p.name.toLowerCase().includes(q)) ||
                    (p.ingredients && p.ingredients.toLowerCase().includes(q)) ||
                    (p.weight && p.weight.toLowerCase().includes(q))
                );
            });
        }

        switch (this.filters.sort) {
            case "price-asc":
                list.sort((a,b)=>a.price - b.price);
                break;
            case "price-desc":
                list.sort((a,b)=>b.price - a.price);
                break;
            case "new-asc":
                list.sort((a,b)=>a.createdAt - b.createdAt);
                break;
            case "new-desc":
            default:
                list.sort((a,b)=>b.createdAt - a.createdAt);
        }

        const total = list.length;
        const pages = Math.max(1, Math.ceil(total / this.pageSize));
        if (this.currentPage > pages) this.currentPage = pages;

        const start = (this.currentPage - 1) * this.pageSize;
        const pageItems = list.slice(start, start + this.pageSize);

        container.innerHTML = "";
        if (pageItems.length === 0) {
            container.innerHTML = `<p class="empty-note">Страви не знайдені. Додайте нові або змініть фільтри.</p>`;
        } else {
            pageItems.forEach(p => container.appendChild(this.createCard(p)));
        }

        this.renderPagination(pages);
    },

    createCard(product) {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${product.photo}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/150?text=No+Image'">
            <div style="flex:1">
                <h3>${product.name}</h3>
                <div class="card-meta"><b>Категорія:</b> ${product.category} · <b>Ціна:</b> ${product.price} грн</div>
                <p class="card-meta"><b>Вага:</b> ${product.weight}</p>
                <p>${product.ingredients}</p>
                <div style="margin-top:8px; color:#999; font-size:12px;">ID: ${product.id} • Додано: ${new Date(product.createdAt).toLocaleString()}</div>
            </div>
            <div class="actions" style="display:flex; flex-direction:column; gap:8px;">
                <button class="btn btn-secondary btn-edit" data-id="${product.id}">✏ Редагувати</button>
                <button class="btn btn-primary btn-delete" data-id="${product.id}" style="background:#e74c3c">🗑 Видалити</button>
            </div>
        `;
        return card;
    },

    renderPagination(totalPages) {
        paginationEl.innerHTML = "";
        const createBtn = (text, cls = "", disabled = false) => {
            const b = document.createElement("button");
            b.textContent = text;
            b.className = `page-btn ${cls}`;
            if (disabled) b.disabled = true;
            return b;
        };

        const prev = createBtn("←", "", this.currentPage === 1);
        prev.addEventListener("click", ()=> { if (this.currentPage>1){ this.currentPage--; this.renderList(); } });
        paginationEl.appendChild(prev);

        const maxShow = 7;
        let start = Math.max(1, this.currentPage - 3);
        let end = Math.min(totalPages, start + maxShow - 1);
        if (end - start + 1 < maxShow) start = Math.max(1, end - maxShow + 1);

        for (let i = start; i <= end; i++) {
            const pbtn = createBtn(i, i === this.currentPage ? "active" : "");
            if (i === this.currentPage) pbtn.classList.add("active");
            pbtn.addEventListener("click", ()=> { this.currentPage = i; this.renderList(); });
            paginationEl.appendChild(pbtn);
        }

        const next = createBtn("→", "", this.currentPage === totalPages);
        next.addEventListener("click", ()=> { if (this.currentPage<totalPages){ this.currentPage++; this.renderList(); } });
        paginationEl.appendChild(next);
    },

    bindListActions(onEdit, onDelete) {
        container.addEventListener("click", (e) => {
            const editBtn = e.target.closest(".btn-edit");
            if (editBtn) {
                const id = Number(editBtn.dataset.id);
                onEdit(id);
                return;
            }
            const delBtn = e.target.closest(".btn-delete");
            if (delBtn) {
                const id = Number(delBtn.dataset.id);
                onDelete(id);
                return;
            }
        });
    }
};
