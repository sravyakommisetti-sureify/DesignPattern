const singleton = (function () {
  let instance;
  function createInstance() {
    return {
      instance: 'madhav'
    }
  }
  return {
    getInstance () {
      if (!instance) {
        instance = createInstance()
      }
      return instance
    }
  }
})()

const first = singleton.getInstance();
const second = singleton.getInstance();

console.log(first === second)

const Logger = (function () {
  let instance;
  function createLoggerFunctions () {
    return {
      info: (message) => {
        console.log('[Info]:', message)
      },
      debug: (message) => {
        console.log('[Debug]:', message)
      },
      error: (message) => {
        console.log('[Error]:', message)
      },
      warn: (message) => {
        console.log('[Warn]:', message)
      }
    }
  }

  // this is we call it as eager initialization, as the instance is initialized when this IIFE is runned
  // we use this approach when we dont want to control the intantiation of the singleton.
  if (!instance) {
    instance = createLoggerFunctions();
  }
  return instance
})()

const firstLogger = Logger;
const secondLogger = Logger;

firstLogger.info('Everything looks good');
secondLogger.debug('Good catch');


const LazyLogger = (function () {
  let instance;
  function createLoggerFunctions () {
    return {
      info: (message) => {
        console.log('[Info]:', message)
      },
      debug: (message) => {
        console.log('[Debug]:', message)
      },
      error: (message) => {
        console.log('[Error]:', message)
      },
      warn: (message) => {
        console.log('[Warn]:', message)
      }
    }
  }

  return {
    // this is we call it as lazy initialization, as the instance is initialized only when we call getInstance method
    // we use this approach when we want to control the intantiation of the singleton.
    getInstance () {
      if (!instance) {
        instance = createLoggerFunctions();
      }
      return instance
    }
  }
})()

const firstLazyLogger = LazyLogger.getInstance();
const secondLazyLogger = LazyLogger.getInstance();

firstLazyLogger.info('Everything looks good - lazy');
secondLazyLogger.debug('Good catch - lazy');

console.log(firstLazyLogger === secondLazyLogger)
