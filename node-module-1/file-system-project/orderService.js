import fs from 'node:fs/promises'

const ORDER_PATH = './data/orders.json'

export const getOrders = async()=>{
    try {
        const res = await fs.readFile(ORDER_PATH, "utf-8")
       const data = JSON.parse(res)
        return data;
    } catch (error) {
        console.log(error);
    }
}

export const getOrderById = async(id)=>{
    try {
        const allOrders = await getOrders();
       return allOrders.find(order=> order.id === id);

    } catch (error) {
        console.log(error);
        
    }
}

export const createOrder = async(order)=>{
  const orders = await getOrders()
  orders.push(order)
  await fs.writeFile(ORDER_PATH, JSON.stringify(orders,null,2))
  return orders;
}

export const updateOrderStatusById = async(id, status)=>{
 const orders = await getOrders();
//  orders.map((order)=>{
//     if(order.id===id){
//      return {...order, status: status}
//     }
//     return order;
//  })
const index = orders.findIndex(orders=>orders.id === id)
orders[index] = {
    ...orders[index], status: status
}
  await fs.writeFile(ORDER_PATH, JSON.stringify(orders, null, 2))
 return orders ;

}

export const deleteOrderById = async(id)=>{
    const orders = await getOrders()
    const updateOrders = orders.filter((order) => order.id !== id);
   await fs.writeFile(ORDER_PATH, JSON.stringify(updateOrders, null, 2));
    return updateOrders;
}