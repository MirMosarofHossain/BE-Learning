import { createOrder, deleteOrderById, getOrders, updateOrderStatusById } from "./orderService.js"


const main = async()=>{
// const data = await getOrders();
// console.log(data);

// const data = await createOrder({
//   id: 103,
//   customer: "Mir",
//   product: "Watch",
//   status: "processing",
// });
//  const data = await updateOrderStatusById(103, "Approved")
const data =  await deleteOrderById(102);

console.log(data);

}

main()