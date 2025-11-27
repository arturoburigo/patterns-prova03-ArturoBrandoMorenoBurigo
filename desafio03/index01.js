// Interface Segregation Principle (ISP)
// Clients shouldn't be forced to depend on interfaces they don't use

console.log("=== Interface Segregation Principle (ISP) ===\n");

class Workable {
  work() {
    throw new Error("work() must be implemented");
  }
}

class Eatable {
  eat() {
    throw new Error("eat() must be implemented");
  }
}

class Rechargeable {
  recharge() {
    throw new Error("recharge() must be implemented");
  }
}

class HumanWorker extends Workable {
  constructor(name) {
    super();
    this.name = name;
    this.eatable = new Eatable();
  }

  work() {
    console.log(`${this.name} is working on tasks`);
  }

  eat() {
    console.log(`${this.name} is taking a lunch break`);
  }
}

class RobotWorker extends Workable {
  constructor(model) {
    super();
    this.model = model;
    this.rechargeable = new Rechargeable();
  }

  work() {
    console.log(`${this.model} is working 24/7`);
  }

  recharge() {
    console.log(`${this.model} is recharging batteries`);
  }
}

const john = new HumanWorker("John");
const robot = new RobotWorker("RobotX-2000");

console.log("Human Worker:");
john.work();
john.eat();

console.log("\nRobot Worker:");
robot.work();
robot.recharge();

console.log("\n✅ Each worker only implements methods it actually uses");
