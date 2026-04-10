// Factory pattern is to create product without specifing the concreate classes

class Chair {
  constructor(type: string) {
    console.log(`I am ${type} chair`);
  }
}

abstract class ChairFactory {
  public abstract createChair(): Chair;
}

class TwoHandChair extends ChairFactory {
  public createChair() {
    const chair = new Chair("two hand");
    return chair;
  }
}

class NoHandChair extends ChairFactory {
  public createChair() {
    const chair = new Chair("no hand");
    return chair;
  }
}

function clientCode(chairFactory: ChairFactory) {
  console.log("I am client, building a chair");
  chairFactory.createChair();
}

clientCode(new TwoHandChair());
clientCode(new NoHandChair());
