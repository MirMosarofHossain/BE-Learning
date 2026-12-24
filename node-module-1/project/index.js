import { sentBulkEmail } from "./emails.js";
import { getDashboardData } from "./products.js";
import { searchProduct } from "./search.js";

// getDashboardData();
// sentBulkEmail();
searchProduct("iphone");
setTimeout(()=>{
    searchProduct("iphone 6");
},100)