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
        console.log("YOUR SELECTED:",menu[userChoice-1]);
        r1.close();
    }else{
        console.log("INVALID CHOICE! Plss try again");
        selectFood();
    }  
});
}
selectFood();