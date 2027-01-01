let order={
    food: "Pizza",
"price": 200,
quantity: 2,
customer: "Rahul"
};
let customerData =JSON.stringify(order);
console.log(typeof order);
console.log(typeof customerData);

let neworder =JSON.parse(customerData);
console.log(neworder.customer);
console.log(neworder.food);