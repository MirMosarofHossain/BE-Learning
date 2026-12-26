import fs from "node:fs/promises"
import { AppError } from "../error.js";
const PATH = "../data/newOrders.json"

export const getAllOrders = async ()=>{
    try {
        const allOrders = await fs.readFile(PATH, "utf-8");
        return allOrders.trim() ? JSON.parse(allOrders) : [];
    } catch (error) {
        if (error.code === "ENOENT") {
          return [];
        }
        throw error;
    }

}

export const createOrder = async (order)=>{
    try {
        const allOrders = await getAllOrders();
        allOrders.push({...order, id: (allOrders.length + 1)});
        await fs.writeFile(PATH, JSON.stringify(allOrders, null, 2));
        return allOrders;
    } catch (error) {
        throw error;
    }
}

export const getOrderById = async(id)=>{
try {
    const allOrders = await getAllOrders();
    console.log(allOrders);
    
    const res = allOrders.find((order)=> order.id === id);
    console.log(res, id);
    return res;
} catch (error) {
    throw error;
}
}

export const updateOrderStatusById = async(id, status)=>{
    try {
         const orders = await getAllOrders();
         const index = orders.findIndex((orders) => orders.id === id);
         if (index == -1) {
           throw new AppError({ msg: "order not found", status: 404 });
         }
         orders[index] = {
           ...orders[index],
           status: status,
         };
         await fs.writeFile(PATH, JSON.stringify(orders, null, 2));
         return orders[index];
    } catch (error) {
        throw error;
    }
}