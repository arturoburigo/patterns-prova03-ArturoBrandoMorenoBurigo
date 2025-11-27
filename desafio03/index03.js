// Creator Pattern (GRASP)
// A class should create instances it closely uses or contains

console.log("=== Creator Pattern (GRASP) ===\n");

class OrderItem {
  constructor(product, quantity, price) {
    this.product = product;
    this.quantity = quantity;
    this.price = price;
  }

  getTotal() {
    return this.quantity * this.price;
  }

  display() {
    console.log(`  ${this.product} x${this.quantity} @ $${this.price} = $${this.getTotal()}`);
  }
}

class Order {
  constructor(orderId, customerName) {
    this.orderId = orderId;
    this.customerName = customerName;
    this.items = [];
  }

  addItem(product, quantity, price) {
    const item = new OrderItem(product, quantity, price);
    this.items.push(item);
    return item;
  }

  getTotal() {
    return this.items.reduce((sum, item) => sum + item.getTotal(), 0);
  }

  display() {
    console.log(`Order #${this.orderId} - Customer: ${this.customerName}`);
    console.log("Items:");
    this.items.forEach((item) => item.display());
    console.log(`Total: $${this.getTotal()}\n`);
  }
}

const order1 = new Order(1001, "Alice Johnson");
order1.addItem("Laptop", 1, 899.99);
order1.addItem("Mouse", 2, 25.5);
order1.addItem("Keyboard", 1, 75.0);
order1.display();

const order2 = new Order(1002, "Bob Smith");
order2.addItem("Monitor", 2, 299.99);
order2.addItem("HDMI Cable", 2, 15.0);
order2.display();

console.log("✅ Order class creates OrderItem instances (Creator responsibility)");
