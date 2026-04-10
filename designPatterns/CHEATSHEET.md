# Design Patterns - Mental Model & Cheat Sheet

---

## The Big Picture: One Sentence to Rule Them All

> **Creational** = HOW objects are born
> **Structural** = HOW objects are connected
> **Behavioral** = HOW objects talk to each other

---

## Mental Model: The Restaurant Analogy

Imagine you're running a restaurant. Every design pattern maps to a role or process inside it:

```
 CREATIONAL (The Kitchen Setup)        STRUCTURAL (The Building)         BEHAVIORAL (The Service)
 --------------------------------      ----------------------------      ----------------------------
 Singleton  = One head chef only       Adapter   = Power converter       Observer   = Order bell
 Factory    = Menu (pick a dish)       Decorator = Toppings on pizza     Strategy   = Payment method
 Builder    = Custom burger order      Proxy     = Reservation desk      Command    = Order slip
 Prototype  = Copy yesterday's soup    Facade    = "Just press START"    State      = Open/Closed sign
 Abst.Fact. = Italian vs Mexican menu  Bridge    = Dine-in vs Takeout    Mediator   = Head waiter
                                       Composite = Combo meals            Chain/Resp = Support escalation
                                                                          Template   = Recipe steps
```

---

## CREATIONAL PATTERNS (5) - "How to make things"

### Singleton - "There can be only one"
```
Think: One TV remote per house
Rule:  getInstance() always returns the SAME object
When:  Logger, DB connection pool, config manager
```
```ts
class Logger {
  private static instance: Logger;
  static getInstance() {
    if (!this.instance) this.instance = new Logger();
    return this.instance;
  }
}
```
**Mnemonic**: **S**ingleton = **S**ingle instance

---

### Factory - "I'll make it, you don't worry about how"
```
Think: Ordering "a coffee" - you don't grind the beans yourself
Rule:  A method decides WHICH class to instantiate
When:  Multiple types sharing an interface, decision at runtime
```
```ts
function createChair(type): Chair {
  if (type === "two-hand") return new TwoHandChair();
  if (type === "no-hand")  return new NoHandChair();
}
```
**Mnemonic**: **F**actory = **F**ork in the road (which type?)

---

### Builder - "Step by step, piece by piece"
```
Think: Subway sandwich - bread, then meat, then veggies, then sauce
Rule:  Chain method calls, call build() at the end
When:  Complex objects with many optional parts
```
```ts
new GroceryCollection()
  .addCement(1)
  .addSand(2)
  .addWater(3)
  .mix();
```
**Mnemonic**: **B**uilder = **B**rick by brick

---

### Prototype - "Xerox it"
```
Think: Copy-paste a document and edit the copy
Rule:  Clone an existing object instead of creating from scratch
When:  Object creation is expensive, need slight variations
```
```ts
const clone = Object.create(original);
```
**Mnemonic**: **P**rototype = **P**hotocopy

---

### Abstract Factory - "Factory of factories"
```
Think: IKEA vs Pottery Barn - each produces a whole FAMILY of furniture
Rule:  Create families of related objects without specifying concrete classes
When:  Need consistent object families (e.g., UI themes)
```
**Mnemonic**: **A**bstract Factory = **A**ssortment pack

---

## STRUCTURAL PATTERNS (6) - "How to connect things"

### Adapter - "Square peg, round hole? I got you"
```
Think: USB-C to headphone jack dongle
Rule:  Wrap an old interface to match a new one
When:  Integrating legacy code or third-party libraries
```
```
Client expects JSON --> [Adapter] --> Library speaks XML
```
**Mnemonic**: **A**dapter = **A**daptor plug

---

### Decorator - "Layer it on"
```
Think: Base coffee + milk + sugar + whipped cream
Rule:  Wrap an object to add behavior WITHOUT changing it
When:  Adding features dynamically, avoiding subclass explosion
```
```tsr
const dressed = new Sweater(new Sweater(new Basic()));
// Each layer adds behavior on top
```
**Mnemonic**: **D**ecorator = **D**ressing up (layers of clothes)

---

### Proxy - "Talk to my agent"
```
Think: Celebrity's bodyguard - controls who gets access
Rule:  A stand-in object that controls access to the real one
When:  Lazy loading, caching, access control, logging
```
```
Client --> [Proxy: checks/caches] --> RealObject
```
**Mnemonic**: **P**roxy = **P**rotection layer

---

### Facade - "One button does it all"
```
Think: TV remote "Netflix" button (turns on TV + opens app + logs in)
Rule:  Simple interface hiding a complex subsystem
When:  Simplifying a library, reducing coupling to internals
```
```ts
facade.uploadAFile(file);
// Hides: login -> convert -> upload -> getLink
```
**Mnemonic**: **F**acade = **F**ront desk (hides the back office)

---

### Bridge - "Mix and match"
```
Think: Any phone + Any charger (USB-C bridges them)
Rule:  Separate WHAT something is from HOW it's implemented
When:  Two independent dimensions of variation
```
```
Abstraction (App type)     Implementation (Theme)
  - MobileApp         x      - DarkTheme
  - WebApp            x      - LightTheme
```
**Mnemonic**: **B**ridge = **B**oth dimensions independent

---

### Composite - "Trees all the way down"
```
Think: File system - folders contain files AND other folders
Rule:  Treat individual objects and groups uniformly
When:  Tree structures, nested hierarchies, recursive totals
```
```
Box
 |-- Product ($5)
 |-- Box
      |-- Product ($3)
      |-- Product ($2)
Total = $10 (recursive sum)
```
**Mnemonic**: **C**omposite = **C**ontainer of containers

---

## BEHAVIORAL PATTERNS (7) - "How things communicate"

### Observer - "Don't call us, we'll call you"
```
Think: YouTube subscribe button - get notified on new videos
Rule:  Subject notifies all registered observers on change
When:  Event systems, reactive UIs, pub-sub
```
```
Subject.notify() --> Observer1.update()
                 --> Observer2.update()
                 --> Observer3.update()
```
**Mnemonic**: **O**bserver = **O**n-change notification

---

### Strategy - "Same goal, different approach"
```
Think: Getting to work: drive / bus / bike - same result, different how
Rule:  Swap algorithms at runtime via a common interface
When:  Multiple ways to do the same thing, chosen dynamically
```
```ts
service.setNotificationType(new SMSNotificationService());
service.sendNotification(); // sends SMS
service.setNotificationType(new EmailNotificationService());
service.sendNotification(); // sends Email
```
**Mnemonic**: **S**trategy = **S**wappable algorithm

---

### Command - "Write it down, execute later"
```
Think: Restaurant order slip - waiter takes it, kitchen executes it
Rule:  Encapsulate a request as an object
When:  Undo/redo, queuing, scheduling, macro recording
```
```
Invoker (Switch) --> Command (LightOnCommand) --> Receiver (Light)
     press()           execute()                    turnOn()
```
**Mnemonic**: **C**ommand = **C**oupon (hand it over, redeem later)

---

### State - "I behave differently depending on my mood"
```
Think: Phone: ring / vibrate / silent - same button, different behavior
Rule:  Object changes behavior when its internal state changes
When:  State machines, workflow engines, UI modes
```
```
Phone.state = Ringing  --> phone.alert() = "RING RING!"
Phone.state = Vibrate  --> phone.alert() = "bzzz bzzz"
Phone.state = Muted    --> phone.alert() = "..."
```
**Mnemonic**: **S**tate = **S**hape-shifter

---

### Mediator - "All through the middleman"
```
Think: Air traffic control - planes don't talk to each other directly
Rule:  Centralize complex communication between objects
When:  Chat rooms, form validation, UI component coordination
```
```
User1 --\                  /--> User2
User3 ----> [Chatroom] ---+--> User4
User5 --/                  \--> User6
```
**Mnemonic**: **M**ediator = **M**iddleman

---

### Chain of Responsibility - "Pass it along"
```
Think: Express.js middleware: auth -> validate -> handler -> response
Rule:  Pass request through a chain of handlers until one handles it
When:  Middleware, approval workflows, event bubbling
```
```
Request --> [Handler1] --next--> [Handler2] --next--> [Handler3]
```
**Mnemonic**: **C**hain = **C**onveyor belt

---

### Template Method - "Follow the recipe, customize the filling"
```
Think: Baking: preheat -> mix -> bake -> cool (mix changes per recipe)
Rule:  Base class defines the skeleton, subclasses fill in steps
When:  Algorithms with fixed structure but variable steps
```
```ts
// Fixed skeleton:
processDocument() {
  this.load();        // abstract - subclass defines
  this.process();     // abstract - subclass defines
  this.validate();    // abstract - subclass defines
  this.save();        // concrete - shared
}
```
**Mnemonic**: **T**emplate = **T**emplate with blanks to fill

---

## Quick Decision Flowchart

```
Need to CREATE an object?
  |
  |-- Only one instance ever? ................... Singleton
  |-- Complex with many parts? ................. Builder
  |-- Multiple types, pick at runtime? ......... Factory
  |-- Family of related types? ................. Abstract Factory
  |-- Clone an existing one? ................... Prototype
  
Need to STRUCTURE / CONNECT objects?
  |
  |-- Old interface doesn't fit new code? ...... Adapter
  |-- Add features without subclassing? ........ Decorator
  |-- Control access or add lazy loading? ...... Proxy
  |-- Simplify a complex subsystem? ............ Facade
  |-- Two independent dimensions vary? ......... Bridge
  |-- Tree / nested hierarchy? ................. Composite

Need to manage BEHAVIOR / COMMUNICATION?
  |
  |-- Notify many on a change? ................. Observer
  |-- Swap algorithm at runtime? ............... Strategy
  |-- Encapsulate action as object? ............ Command
  |-- Behavior changes with state? ............. State
  |-- Reduce direct object coupling? ........... Mediator
  |-- Pass through handler chain? .............. Chain of Responsibility
  |-- Fixed steps, variable implementation? .... Template Method
```

---

## Easily Confused Pairs

| Pattern A | Pattern B | Key Difference |
|-----------|-----------|----------------|
| **Strategy** | **State** | Strategy = caller picks the algorithm. State = object auto-switches behavior based on internal state. |
| **Adapter** | **Facade** | Adapter = makes ONE interface compatible. Facade = simplifies MANY interfaces into one. |
| **Adapter** | **Bridge** | Adapter = fix after the fact. Bridge = designed in from the start. |
| **Decorator** | **Proxy** | Decorator = adds new behavior. Proxy = controls access to existing behavior. |
| **Factory** | **Abstract Factory** | Factory = one product type. Abstract Factory = family of product types. |
| **Observer** | **Mediator** | Observer = broadcast (1-to-many). Mediator = coordinated routing (many-to-many). |
| **Command** | **Strategy** | Command = WHAT to do (action). Strategy = HOW to do it (algorithm). |
| **Template** | **Strategy** | Template = inheritance (override steps). Strategy = composition (swap objects). |

---

## The Acronym Cheat Code

### Creational: **S-F-B-P-A** = "**S**ome **F**olks **B**uild **P**retty **A**pps"
> Singleton, Factory, Builder, Prototype, Abstract Factory

### Structural: **A-D-P-F-B-C** = "**A** **D**ecent **P**rogrammer **F**inds **B**etter **C**ode"
> Adapter, Decorator, Proxy, Facade, Bridge, Composite

### Behavioral: **O-S-C-S-M-C-T** = "**O**ur **S**oftware **C**an **S**olve **M**ost **C**oding **T**asks"
> Observer, Strategy, Command, State, Mediator, Chain of Responsibility, Template

---

*Generated from the implementations in this repo. Each pattern has a working TypeScript/JavaScript example in the `designPatterns/` directory.*
