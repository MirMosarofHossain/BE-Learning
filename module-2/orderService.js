import fs from "node:fs/promises"
const PATH = "./data/orders.json"

export const getAllOrders = async (order)=>{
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