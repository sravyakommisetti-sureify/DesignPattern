// this pattern is used for passing commands.
// lets take a scenario, we want to turn on the light using a switch. Or we order a food item in a restaurant , the waiter notes down ur order in a slip of paper
// he pass down this paper to chef inside in kitchen. The chef preps ur food based on the details in the slip. So here slip acts like a command.
// So the three main components inside command pattern
// 1. Command 2. Invoker 3. Receiver

interface Command {
  execute: () => void;
}

// Receiver.
class Light {
  public turnOn() {
    console.log("Light is on");
  }

  public turnOff() {
    console.log("Light is off");
  }
}

// Command which will modify or apply on to the receiver. It uses receiver.
class LightOnCommand implements Command {
  private light: Light;

  constructor(light: Light) {
    this.light = light;
  }

  public execute() {
    this.light.turnOn();
  }
}

class LightOffCommand implements Command {
  private light: Light;

  constructor(light: Light) {
    this.light = light;
  }

  public execute() {
    this.light.turnOff();
  }
}

// Invoker used to apply commands on to the recevier. It takes commands.
class Switch {
  command: Command | null = null;

  setCommand(command: Command) {
    this.command = command;
    this.press();
  }
  press() {
    this.command?.execute();
  }
}

const light = new Light();
const lightOnCommand = new LightOnCommand(light);
const lightOffCommand = new LightOffCommand(light);
const switch1 = new Switch();
switch1.setCommand(lightOnCommand);

switch1.setCommand(lightOffCommand);
