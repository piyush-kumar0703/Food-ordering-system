let resturant={
/*name: "Food Corner",
location : "Patna",
rating : 4.5,*/
menu: [
     { name:"Pizza",price:200,},
     { name:"Burger",price:120,},
     {name: "Momos",price:100}
    ]
};
/*
for(let key in resturant){
    console.log(key, resturant[key]);
} */

for(let i=0; i<resturant.menu.length; i++){
    console.log(resturant.menu[i].name,"-",resturant.menu[i].price);
}

