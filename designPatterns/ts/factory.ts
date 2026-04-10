interface Animal {
  readonly bark: () => void;
  readonly name: string;
  readonly category: Category;
}

type Category = 'Herbivorous' | 'Carnivorous';

function Dog(): Animal {
  return {
    name: 'dog',
    category: 'Carnivorous',
    bark: () => {
      console.log('I am dog')
    }
  }
}

function Cow(): Animal {
  return {
    name: 'cow',
    category: 'Herbivorous',
    bark: () => {
      console.log('I am cow')
    }
  }
}

class FactoryMethod {
  animal: Animal | undefined
  constructor (name: string) {
    switch (name) {
      case 'dog': 
        this.animal = Dog();
        break
      case 'cow':
        this.animal =  Cow()
        break
    }
  }
}

const dog = new FactoryMethod('dog').animal;
dog?.bark();
