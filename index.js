//Task:
//You are building the checkout feature for a grocery app. You receive an array of "item" objects. 
// Your goal is to process this data to give the customer a summary.

//i am given an array of objects 
//first task is to filter out the array for each category
//second task is to use map to create a new array for all items 
//third i will use reduce to calculate the total of all items 

const cart = [
  { name: "Apples", price: 2.5, category: "Produce" },
  { name: "Milk", price: 3.0, category: "Dairy" },
  { name: "Bread", price: 2.0, category: "Bakery" },
  { name: "Bananas", price: 1.5, category: "Produce" },
  { name: "Cheese", price: 5.0, category: "Dairy" },
  { name: "Cheese", price: 8.0, category: "Dairy" }
];

// const onlyProduce = cart.filter((item) => {
//     return item.category === "Produce"
// })
// // console.log(onlyProduce)
// const producePrice = onlyProduce.map((item) => `${item.name} - $${item.price}`)
// // console.log(producePrice)
// const total = cart.reduce((acc, item) =>{
//     return acc + item.price
// }, 0);
// console.log(total)

//final answer

function getCategoryTotal(categoryName){
    const category = cart.filter((item) =>{
        return item.category === categoryName
    })

    const total = category.reduce((acc, item) =>{
        return acc + item.price
    },0)
    return total
}

console.log(getCategoryTotal('Produce'))
