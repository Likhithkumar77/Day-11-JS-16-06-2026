// Create examples demonstrating object copying techniques

const original = {name:"Leo", age:30, address: {city:"Mumbai",code:"54321"}}
console.log(original)

//shallow copy
const shallowCopy = {...original}
shallowCopy.address.city = "BLR"
console.log("\nAfter modifying shallow copy:");
console.log("Shallow Copy:", shallowCopy);
console.log(original);


// Deep Copy
const deepCopy = structuredClone(original);
deepCopy.address.city = "Delhi";
console.log("\nAfter modifying deep copy:");
console.log("Deep Copy:", deepCopy);
console.log("Original Object:", original);