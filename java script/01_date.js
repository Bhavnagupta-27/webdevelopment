let mydate=new Date()
console.log(mydate.toString())
console.log(mydate.toLocaleString())
console.log(typeof mydate)//object
let mycreate=new Date(2023,0,23)
console.log(mycreate.toLocaleString())
let mycreatedate=new Date("01-10-2026")
console.log(mycreatedate.getTime())
console.log(Date.now()/1000)