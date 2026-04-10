interface LoggerImplementation {
  log: ((message: string) => void) | undefined;
}

class Logger implements LoggerImplementation {
  log(message: string) {
    console.log("This is your message " + message);
  }
}

const logger = (function () {
  let instance: Logger | undefined;
  function createInstance() {
    instance = new Logger();
    return instance;
  }

  if (!instance) {
    return createInstance();
  }
  return instance;
})();

logger.log("My name is madhav");
