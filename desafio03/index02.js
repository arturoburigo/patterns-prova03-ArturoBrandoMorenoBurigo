// Open/Closed Principle (OCP)
// Open for extension, closed for modification

console.log("=== Open/Closed Principle (OCP) ===\n");

class Discount {
  calculate(price) {
    throw new Error("calculate() must be implemented");
  }
}

class NoDiscount extends Discount {
  calculate(price) {
    return price;
  }

  getDescription() {
    return "No discount applied";
  }
}

class PercentageDiscount extends Discount {
  constructor(percentage) {
    super();
    this.percentage = percentage;
  }

  calculate(price) {
    return price - (price * this.percentage) / 100;
  }

  getDescription() {
    return `${this.percentage}% discount applied`;
  }
}

class FixedDiscount extends Discount {
  constructor(amount) {
    super();
    this.amount = amount;
  }

  calculate(price) {
    return Math.max(0, price - this.amount);
  }

  getDescription() {
    return `$${this.amount} fixed discount applied`;
  }
}

class SeasonalDiscount extends Discount {
  constructor(season, percentage) {
    super();
    this.season = season;
    this.percentage = percentage;
  }

  calculate(price) {
    return price - (price * this.percentage) / 100;
  }

  getDescription() {
    return `${this.season} special: ${this.percentage}% off`;
  }
}

class PriceCalculator {
  constructor(discount) {
    this.discount = discount;
  }

  calculateFinalPrice(originalPrice) {
    const finalPrice = this.discount.calculate(originalPrice);
    return finalPrice.toFixed(2);
  }

  displayPrice(originalPrice) {
    const finalPrice = this.calculateFinalPrice(originalPrice);
    console.log(`Original Price: $${originalPrice.toFixed(2)}`);
    console.log(`${this.discount.getDescription()}`);
    console.log(`Final Price: $${finalPrice}\n`);
  }
}

const originalPrice = 100.0;
console.log("Product Price: $100.00\n");

const calculator1 = new PriceCalculator(new NoDiscount());
calculator1.displayPrice(originalPrice);

const calculator2 = new PriceCalculator(new PercentageDiscount(20));
calculator2.displayPrice(originalPrice);

const calculator3 = new PriceCalculator(new FixedDiscount(15));
calculator3.displayPrice(originalPrice);

const calculator4 = new PriceCalculator(new SeasonalDiscount("Black Friday", 35));
calculator4.displayPrice(originalPrice);

console.log("✅ New discount types can be added without modifying existing code");
