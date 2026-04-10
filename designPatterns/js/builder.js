// This is immutable builder pattern, each method returns a new instance of the object with the updated state.
// This is useful when we want to create a new object with the updated state without mutating the original object.
const GroceryCollection = (function collector (list = []){
  let groceryList = [...list]
  const addVegitables = (itemName) => {
    groceryList.push(itemName);
    return collector(groceryList);
  } 
  const addFruits = (itemName) => {
    groceryList.push(itemName)
    return collector(groceryList);
  }
  const collect = () => {
    return groceryList;
  }
  return {
    addFruits,
    addVegitables,
    collect
  }
})();

const itemsList = GroceryCollection.addFruits('Apple').addVegitables('Brinjal').collect();
console.log(itemsList)

// This is mutable builder pattern, each method updates the state of the object and returns the same instance of the object.
// This is useful when we want to create a new object with the updated state by mutating the original object.
class GroceryCollectionClass {
  constructor(list) {
    this.groceryList = [...list]
  }
  addVegitables(itemName) {
    this.groceryList.push(itemName);
    return this;
  }
  addFruits(itemName) {
    this.groceryList.push(itemName)
    return this;
  }
  collect() {
    return this.groceryList;
  } 
}

const itemsListClass = new GroceryCollectionClass([]).addFruits('Mango').addVegitables('Carrot').collect();
console.log(itemsListClass)