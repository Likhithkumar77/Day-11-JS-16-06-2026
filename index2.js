//Implement shallow copying using spread operator and Object.assign()


// Shallow copy using spread operator
const original = {
    name: "Ishan",
    age: 24,
    address: {
        city: "Hyderabad"
    }
}
const copy1 = { ...original }
copy1.name = "Dev"
copy1.address.city = "Chennai"

console.log("Original Object:")
console.log(original)
console.log("\nCopied Object:")
console.log(copy1)



//Shallow Copy Using Object.assign()
const originall = {
    name: "John",
    age: 20,
    address: {
        city: "Mumbai"
    }
}
const copy2 = Object.assign({}, originall)
copy2.name = "David"
copy2.address.city = "Pune"

console.log("Original Object:")
console.log(originall)
console.log("\nCopied Object:")
console.log(copy2)