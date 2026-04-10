// state pattern when we want to modify the context state cleanly.
// Suppose lets take an example, we set our phone to dnd, vibrate and ringing states. We wont be writing the all
// the if conditions here in a single context phone.

interface PhoneState {
  mute: () => void;
  play: () => void;
  vibrate: () => void;
}

class Ringing implements PhoneState {
  phone: Phone | null;
  constructor(phone: Phone) {
    this.phone = phone
  }
  mute() {
    console.log('Phone is muted');
    this.phone?.setState(new Muted(this.phone))
  }

  vibrate() {
    console.log('Phone is vibrate mode');
    this.phone?.setState(new Vibrate(this.phone))
  }

  play() {
    console.log('Phone is ring mode');
    this.phone?.setState(new Ringing(this.phone))

  }

}

class Muted implements PhoneState {
  phone: Phone | null;
  constructor(phone: Phone) {
    this.phone = phone
  }
  mute() {
    console.log('Phone is muted');
    this.phone?.setState(new Muted(this.phone))
  }

  vibrate() {
    console.log('Phone is vibrate mode');
    this.phone?.setState(new Vibrate(this.phone))
  }

  play() {
    console.log('Phone is ring mode');
    this.phone?.setState(new Ringing(this.phone))

  }

}

class Vibrate implements PhoneState {
  phone: Phone | null;
  constructor(phone: Phone) {
    this.phone = phone
  }
  mute() {
    console.log('Phone is muted');
    this.phone?.setState(new Muted(this.phone))
  }

  vibrate() {
    console.log('Phone is vibrate mode');
    this.phone?.setState(new Vibrate(this.phone))
  }

  play() {
    console.log('Phone is ring mode');
    this.phone?.setState(new Ringing(this.phone))

  }

}
class Phone {
  state: PhoneState;
  constructor() {
    this.state = new Ringing(this)
  }
  setState(phoneState: PhoneState) {
    this.state = phoneState
  }

  mute() {
    this.state.mute()
  }

  vibrate() {
    this.state.vibrate()
  }

  play() {
    this.state.play()
  }
}

const phone = new Phone();
phone.mute();
phone.vibrate();
phone.play();

