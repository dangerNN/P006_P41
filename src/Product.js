export default class Product {
    constructor(name, price, img) {
        this.name = name;
        this.price = price;
        this.img = img; 
    }
    toString() {
        return JSON.stringify({
            name: this.name,
            price: this.price,
            img: this.img
        });
    }
}