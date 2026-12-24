import { createPromiseWithTimer } from "./util.js";

const getProduct = () => ({ id: 1, name: "iPhone 17", price: 80000 });
const getReviews = () => ["Excellent", "Very Good", "Amazing"];
const getInventory = () => ({ stock: 25, available: true });

export const getDashboardData = async () => {
  try {
    const [product, reviews, inventory] = await Promise.all([
      createPromiseWithTimer(getProduct, 3000),
      createPromiseWithTimer(getReviews, 1000, false),
      createPromiseWithTimer(getInventory, 2000),
    ]);
     console.log("Product:", product);
     console.log("Reviews:", reviews);
     console.log("Inventory:", inventory);
  } catch (error) {
    console.log(error);
    
  }
};
