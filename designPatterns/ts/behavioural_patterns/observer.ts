// observer pattern is used when we want to decouple components,
// simply think yu ordered something , will you wait at doorstep to check when the order will arrive ? no right.
// observer is also something , which lets u know whenever the order is out for delivery.
// SO observer is allows objects(observers) to subscribe events in another object(subject).

abstract class Observer {
  abstract update(data: any): void;
}

class Subject {
  observers: Observer[] = [];

  subscribe(observer: Observer) {
    this.observers.push(observer);
  }

  unsubscribe(observerToRemove: Observer) {
    this.observers = this.observers.filter(
      (observer) => observer !== observerToRemove
    );
  }

  notify(data: any) {
    this.observers.forEach((observer) => observer.update(data));
  }
}

class ConcreteObserver extends Observer {
  update(data: any): void {
    console.log("Received data: ", data);
  }
}

const observer1 = new ConcreteObserver();
const observer2 = new ConcreteObserver();
const subject = new Subject();

subject.subscribe(observer1);
subject.subscribe(observer2);

subject.notify({ madhav: "madav" });
