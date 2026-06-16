//Implement deep copying using JSON methods.

const employee = {name:"Sharma", age:25, department: {name:"Non IT", location:"BLR"}}
const deepCopy = JSON.parse(JSON.stringify(employee))
deepCopy.name = "Nair"
deepCopy.department.location = "HYD"
console.log("Original Object:")
console.log(employee)
console.log("\nDeep Copied Object:")
console.log(deepCopy)