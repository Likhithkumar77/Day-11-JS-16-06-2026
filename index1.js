// Compare normal copy, shallow copy, and deep copy

//Normal Copy (Reference Copy)
let obj1 = {
    name: "Roan",
    age: 20
}
let obj2 = obj1         //Normal Copy 
obj2.name = "Sharma"
console.log(obj1.name)
console.log(obj2.name)


//Shallow copy
let obj11 = {
    name: "Ricky",
    address: {
        city: "Bangalore"
    }
}
let obj2 = { ...obj11 } // Shallow copy
obj2.name = "David"
obj2.address.city = "Pune"
console.log(obj11.name)    
console.log(obj11.address.city)


//Deep Copy
let obj111 = {
    name: "Karan",
    address: {
        city: "Deli"
    }
}
let obj2 = structuredClone(obj111)
obj2.address.city = "Pune"
console.log(obj111.address.city)
console.log(obj2.address.city) 