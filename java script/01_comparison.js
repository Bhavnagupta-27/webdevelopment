console.log(2>1)
console.log("2">1)
console.log(null>0)
console.log(null==0)
console.log(null>=0)
//both == and>= work differently because == is
//used to equality check but >=used to comparison so null change its datatype and act as 0 in >=
//=== is used to check data type also
//primitive 
//7 types: string ,number,boolean,null,undefined,symbol,Big int
//java script is a dynamic type  value
//because it's not required to explicitly define datatype
//reference type(non-primitive)
// array objects,functions
const id=symbol('123')
// array object function
const heros=["hello","hii"]//array
let myobj={
  name:"bhavna",
  age:22
}//obj
const myfunction=function(){
  console.log("hello world")
}
// type of null is object
