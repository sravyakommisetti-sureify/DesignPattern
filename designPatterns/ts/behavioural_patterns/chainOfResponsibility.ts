// Chain Of Responsibility design pattern is like passing the work to others, the requester need not to know who process his request.
// basically it decouples requestor and worker.
// think of it like , support system in a company, suppose user raises a issue the support agent will listen to him , if the support agent unable to solve
// the issue he esacaltes this to the dev, dev once again escaltes it to manager. and so on.

// Express middlewares also works in the same way, lets try to re create this.

interface Handler {
  (nextFn?: () => void): void;
}

class App {
  private handlers: Handler[] = [];
  private next: Handler | null = null;

  private nextFn() {
    if (this.handlers.length === 0) return;
    this.next = this.handlers.shift() || null;
    this.next?.(this.nextFn.bind(this));
  }

  public use(handler: Handler) {
    this.handlers.push(handler);
  }

  public start() {
    this.nextFn();
  }
}

const app = new App();
app.use((next) => {
  console.log("First handler");
  next?.();
});

app.use((next) => {
  console.log("Second handler");
  next?.();
});

app.use(() => {
  console.log("Third handler");
});

app.use(() => {
  console.log("Fourth handler");
});

app.start();

// to start the chain
// app['nextFn']();
