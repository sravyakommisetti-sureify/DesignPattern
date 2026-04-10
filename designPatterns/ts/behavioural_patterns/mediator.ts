// Mediator pattern is a kind of pattern we use when we want to decouple the components.
// Think of it as a control panel in a restarant where all services are connected.
// For example the kitchen staff takes orders from panel and send token when food is prepared
// similarly the cleaning staff cleans the plates and plate the food they get events from panel.
// It mainly for communication.

// now lets create a chat room which acts like a mediator.

class User {
  name: string
  chatroom?: Chatroom
  constructor(name: string) {
    this.name = name

  }

  send(message: string, to: User) {
    this.chatroom?.send(message, this, to)
  }

  receive(message: string, from: User) {
    console.log(`${from.name} to ${this.name}: ${message}`)
  }
}
class Chatroom {
  users: Record<string, User> = {};

  register(user: User) {
    this.users[user.name] = user;
    user.chatroom = this
  }

  send(message: string, from: User, to: User) {
    try {
      if (!to || !from) {
        throw new Error('User not found')
      } else {
        to.receive(message, from)
      }
    } catch (e) {
      console.log(e)
    }
  }
}


const chatRoom = new Chatroom();
const alice = new User('alice');
const bob = new User('bob');
const ntr = new User('ntr');

chatRoom.register(alice);
chatRoom.register(bob);
chatRoom.register(ntr);


alice.send('hi ntr', ntr);
ntr.send('hi nakka bava', bob)
