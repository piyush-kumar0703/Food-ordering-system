let food = "Pizza";
const calculateBill = (price,quantity) =>{
return price*quantity;
}
function foodReady(food){
console.log(food ," is ready");
}
function orderFood(food,foodReady){
console.log("YOUR ORDER HAS BEEN PLACED")
foodReady(food);
}

let price=200;
let quantity=3;
let totalBill=calculateBill(price,quantity);
console.log("Total Bill:",totalBill);
orderFood(food,foodReady);