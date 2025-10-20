import React from "react";

const FruitsMarket = () => {
  const fruitsList = [
    //array of object
    { name: "Mango", price: 400, quantity: 30 },
    { name: "Banana", price: 300, quantity: 20 },
    { name: "Peach", price: 200, quantity: 10 },
    { name: "Orange", price: 20, quantity: 70 },
  ];

  const total = fruitsList.reduce((acc, items) => acc + items.price, 0);
  console.log(total);

  //   const filteringFruits =()=>{
  // const price = fruitsList.filter(fruitsList => fruitsList[0] < = 150)
  // console.log(price)
  // return filterFruit

  //here map mutating original array

  //   const updatedFruit = fruitsList.map(item=> {
  //   const updateList = (item.price = 140)
  // return updateList
  // });
  // console.log('updated',fruitsList)

  //now here new obj will be created that will show all not like above whoch change all array we use map to make new array so ...item will do
  const updatedFruits = fruitsList.map((items) => {
    return { ...items, price: 120 };
  });

  const filterFruit = fruitsList.filter((items) => items.price <= 150);
  console.log("Filtered ", filterFruit);

  // (price × quantity for each fruit, then total them all)
// > Write a function calculateTotalValue(fruits) that returns the total market worth.


  return (
    <div>
      Total Price: {total}
      <div> <h2>Updated Fruit Prices</h2>
      <ul>
        {updatedFruits.map((fruit, index) => (
          <li key={index}>
            {fruit.name} - Rs. {fruit.price} (Qty: {fruit.quantity})
          </li>
        ))}
      </ul>
</div>
    </div>
  );
};

export default FruitsMarket;
