
export class Modal {
    constructor() {
        this.el = document.getElementById("modal");
        this.titleEl = document.getElementById("modalTitle");
        this.btnClose = document.getElementById("btnClose");
        this.btnCancel = document.getElementById("btnCancel");
        this.close = this.close.bind(this);
        this.handleOverlay = this.handleOverlay.bind(this);

        if (this.btnClose) this.btnClose.addEventListener("click", this.close);
        if (this.btnCancel) this.btnCancel.addEventListener("click", this.close);
        if (this.el) this.el.addEventListener("click", this.handleOverlay);
    }

    open(title = "Додати страву") {
        if (this.titleEl) this.titleEl.textContent = title;
        this.el.classList.add("open");
    }

    close() {
        this.el.classList.remove("open");
    }

    handleOverlay(e) {
        if (e.target === this.el) this.close();
    }
}
