let customers = [
  {
    name: "Alex",
    email: "alex@email.com",
    purchases: []
  },
  {
    name: "Maria",
    email: "maria@email.com",
    purchases: []
  }
];

console.log(customers);

customers.push({
  name: "Jordan",
  email: "jordan@email.com",
  purchases: []
});

console.log(customers);
customers.shift();
console.log(customers);

customers[0].email = "maria.new@email.com";
console.log(customers);

customers[1].purchases.push("Notebook");
console.log(customers);
customers.forEach(function(customer) {
  console.log(
    `Name: ${customer.name}, Email: ${customer.email}, Total Purchases: ${customer.purchases.length}`
  );
});
