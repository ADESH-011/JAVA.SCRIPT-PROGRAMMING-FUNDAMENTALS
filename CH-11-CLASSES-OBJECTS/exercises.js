// Chapter 11 Exercise: Strategy Pattern & Shopping Cart

class ShoppingCart {
    constructor(discountStrategy = (total) => total) {
        this.items = [];
        this.discountStrategy = discountStrategy;
    }

    addItem(name, price, qty = 1) {
        this.items.push({ name, price, qty });
    }

    subtotal() {
        return this.items.reduce((sum, i) => sum + i.price * i.qty, 0);
    }

    finalTotal() {
        return Number(this.discountStrategy(this.subtotal()).toFixed(2));
    }
}

if (typeof module !== "undefined") {
    module.exports = { ShoppingCart };
}
