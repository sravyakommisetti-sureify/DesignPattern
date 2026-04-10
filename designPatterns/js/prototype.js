const obj1 = {
  key: 'value'
}

const obj2 = Object.create(obj1);
// obj2.key = 'another value'



console.log(obj2, obj1, obj1 === obj2, obj2.key)