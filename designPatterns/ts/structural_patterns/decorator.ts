interface Human {
  getOutfit(): void;
}

class Basic implements Human {
  getOutfit(): void {
    console.log("I am wearing nothing");
  }
}

class Sweater implements Human {
  private human: Human;

  constructor(human: Human) {
    this.human = human;
  }
  getOutfit(): void {
    this.human.getOutfit();
    console.log("I wore a sweater");
  }
}

// Client code
const basicHuman = new Basic();
const human = new Sweater(basicHuman);
human.getOutfit();
const human1 = new Sweater(human);
human1.getOutfit();
