let food="Pizza";
const calculateTotal=()=>{
return price*quantity;
}
const foodReady=(food)=>{
    console.log("Pizza is ready");
}
function orderFood(food,callback){
console.log("order Placed");
console.log("Food:",food);
callback();
}
callback(food);

let price=200;
let quantity=3;
let totalAmount=calculateTotal();
console.log("Total Amount;",totalAmount)