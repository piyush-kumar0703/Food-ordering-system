const readline = require("readline");
const r1=readline.createInterface({
    input:process.stdin,
    output:process.stdout
});
let menu=[
    "Pizza",
    "Burger",
    "Momos",
    "Pasta",
    "Sandwich"
];
console.log("~~~~~~~~","FOOD MENU","~~~~~~~");
for(let i=0;i<menu.length;i++){
    console.log(i+1,".",menu[i])
}
function selectFood(){
r1.question("select your food(1-5):", function(choice){
    let userChoice=Number(choice);
    if(userChoice>=1 && userChoice<=menu.length){
        let selectedFood = menu[userChoice-1];
        console.log("YOUR SELECTED:",selectedFood);
        orderFood(selectedFood, foodPreparation);
        r1.close();

    }else{
        console.log("INVALID CHOICE! Plss try again");
        selectFood();
    }  
});
}
function foodPreparation(food){
    console.log(food + " is being prepared...");
}
function orderFood(food, callback){
    console.log("Order Placed Successfully!");
    callback(food)
}
selectFood();
