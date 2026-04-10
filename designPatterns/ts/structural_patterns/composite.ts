// composite patterns is mostly used for if you find any trees structures in ur code .
// for example, we are service company we deliver products directly and also packaging them
// so we have two options product and box services. Box may contain nested box and products inside of it.
// Suppose if we want to calc the cost for a delivery service,
// we need to calc all box and product separately. Here comes the composite design pattern

abstract class Service {
  protected boxes: Service[] = [];
  protected cost: number = 0;

  public addBox(service: Service): void {}
  public addProduct(value: number): void {}

  public getTotalCost() {
    return this.cost;
  }
}

class Product extends Service {
  public addProduct(value: number): void {
    this.cost = this.cost + value;
  }
}

class Box extends Service {
  public addBox(service: Service): void {
    this.boxes.push(service);
  }

  public getTotalCost(): number {
    let totalCost = this.cost;
    for (const box of this.boxes) {
      totalCost += box.getTotalCost();
    }
    return totalCost;
  }
}

// Client code
const box1 = new Box();
const box2 = new Box();
const box3 = new Box();

const product1 = new Product();
product1.addProduct(100);

const product2 = new Product();
product2.addProduct(200);

const product3 = new Product();
product3.addProduct(300);

box1.addProduct(50); // adding cost directly to box
box1.addBox(product1);
box1.addBox(product2);

box2.addBox(product3);

box3.addBox(box1);
box3.addBox(box2);

console.log("Total cost for delivery service: ", box3.getTotalCost());
