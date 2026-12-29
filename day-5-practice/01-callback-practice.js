/*function pizzaReady(){
    console.log("Pizza Ready");
}
function orderFood(callback){
    console.log("Order Placed");
console.log("Preparing Pizza...");
callback();
}
orderFood(pizzaReady);*/

let selectedFood="Burger";
function foodReady(food){
    console.log("Food is Ready");
}
function orderFood(food,callback){
    console.log("Order Placed");
    console.log("your Selected Food:",selectedFood);
    callback(food);
}
foodReady(food);