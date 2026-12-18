const myarray=[2,4,6,7,true,"hitesh"]//object
//it is flexible can change size
myarray.push(9)
myarray.pop()
myarray.unshift(9)
console.log(myarray)
myarray.shift()
console.log(myarray)
console.log(myarray.includes(9))
console.log(myarray.indexOf(4))
const newarray=myarray.join//it will convert array into string
console.log(newarray)
console.log("A",myarray)
const myn1=myarray.slice(1,3)
console.log(myn1)
console.log("B",myarray)
const myn2=myarray.splice(1,3)
console.log(myn2)
console.log("c",myarray)
