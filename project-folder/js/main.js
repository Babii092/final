
import { Modal } from "./modal.js";

import { Product } from "./product.js";
import { UI } from "./ui.js";

console.log("main.js loaded");

document.addEventListener("DOMContentLoaded", () => {
    const modal = new Modal();
    const form = document.getElementById("dishForm");
    const btnCreate = document.getElementById("btnCreate");
    const btnCancel = document.getElementById("btnCancel");
    const searchInput = document.getElementById("searchInput");
    const filterCategory = document.getElementById("filterCategory");
    const sortSelect = document.getElementById("sortSelect");
    const dishIdInput = document.getElementById("dishId");

    Product.loadAll();
    UI.renderList();

   
    if (btnCreate) {
        btnCreate.addEventListener("click", () => {
            form.reset();
            dishIdInput.value = "";
            modal.open("Додати страву");
        });
    } else {
        console.warn("btnCreate not found in DOM");
    }

    if (btnCancel) {
        btnCancel.addEventListener("click", () => modal.close());
    }


    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const idVal = dishIdInput.value ? Number(dishIdInput.value) : null;
        const data = {
            name: form.name.value.trim(),
            category: form.category.value,
            price: Number(form.price.value),
            weight: form.weight.value.trim(),
            ingredients: form.ingredients.value.trim(),
            photo: form.photo.value.trim()
        };

        if (!data.name || !data.category || data.price === "" || Number.isNaN(data.price) || data.price < 0 || !data.weight || !data.ingredients || !data.photo) {
            alert("Заповніть коректно всі поля. Ціна має бути невід'ємною.");
            return;
        }
        if (!/^https?:\/\//i.test(data.photo)) {
            alert("URL фото має починатися з http:// або https://");
            return;
        }

        if (idVal) {
            Product.update(idVal, data);
        } else {
            Product.add(data);
        }

        UI.currentPage = 1;
        UI.renderList();
        modal.close();
        form.reset();
    });

 
    UI.bindListActions((id) => {
        const p = Product.find(id);
        if (!p) return;
        dishIdInput.value = p.id;
        form.name.value = p.name;
        form.category.value = p.category;
        form.price.value = p.price;
        form.weight.value = p.weight;
        form.ingredients.value = p.ingredients;
        form.photo.value = p.photo;
        modal.open("Редагувати страву");
    }, (id) => {
        showConfirm("Видалити цю страву?", () => {
            Product.remove(id);
            UI.renderList();
        });
    });


    if (searchInput) {
        searchInput.addEventListener("input", (e)=> {
            UI.filters.search = e.target.value;
            UI.currentPage = 1;
            UI.renderList();
        });
    }
    if (filterCategory) {
        filterCategory.addEventListener("change", (e)=> {
            UI.filters.category = e.target.value;
            UI.currentPage = 1;
            UI.renderList();
        });
    }
    if (sortSelect) {
        sortSelect.addEventListener("change", (e)=> {
            UI.filters.sort = e.target.value;
            UI.currentPage = 1;
            UI.renderList();
        });
    }

   
    function showConfirm(text, onYes) {
        const confirmBox = document.createElement("div");
        confirmBox.className = "confirm-box";
        confirmBox.innerHTML = `
            <div class="confirm-card">
                <p style="margin:0 0 12px;">${text}</p>
                <div style="display:flex; justify-content:center; gap:8px;">
                    <button id="confYes" class="btn btn-primary" style="background:#e74c3c">Так</button>
                    <button id="confNo" class="btn btn-secondary">Ні</button>
                </div>
            </div>
        `;
        document.body.appendChild(confirmBox);
        confirmBox.querySelector("#confYes").addEventListener("click", () => {
            onYes?.();
            confirmBox.remove();
        });
        confirmBox.querySelector("#confNo").addEventListener("click", () => confirmBox.remove());
    }
});
