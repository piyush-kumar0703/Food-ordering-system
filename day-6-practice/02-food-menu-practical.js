let foodItem = ["Pizza", "Burger", "Momos", "Fries", "Cold coffee"];

foodItem.forEach(function(foodItem) {
    console.log(foodItem);
});

console.log(foodItem.includes("Momos"));

let result = foodItem.filter(function(food) {
    return food !=="Burger";  
});
console.log(result);
let newFoodList = foodItem.map(function(food) {
    return food + " is available";
});
console.log(newFoodList);
