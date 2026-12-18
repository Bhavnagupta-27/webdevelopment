//memory are two type stack and heap
//stack is used in primitive in stack you get copied value
// heap is used in reference typr in reference typr its address return so changes is possible in main variable
let myyoutube="myname"
let another=myyoutube
another="aarohi"
console.log(another)
console.log(myyoutube)
//what happpen is that a copy form of myyoutube and 
//then it pointed that point so when we change something on another that will not change anything on myyoutube
let userone={
  email:"bhavna@google.com",
  userid:2534
}
let usertwo=userone
//now they both are pointed same thing now when we change something on
//usertwo userone mail is also changed because they are pointed one thing and objecct is non primitive data type
usertwo.email="bhavna@amazon.com"
console.log(userone)
console.log(usertwo)