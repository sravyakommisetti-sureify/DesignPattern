// const obj = {
//   key: 'value',
//   newKey: function() {
//     return this.key
//   }
// }

// console.log(obj);
// const unboundNewKey = obj.newKey;
// const newObj = unboundNewKey.bind(obj);

// console.log(newObj())


function test(str1, str2) {
  this.b = 30;
  console.log(str1,str2,  this);
}
test.apply(null, ['hello', 'world'])
test.call(null, 'hello2', 'world2')
