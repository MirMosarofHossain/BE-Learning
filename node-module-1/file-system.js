// import fs from 'node:fs'
import fs from 'node:fs/promises'

// create file

// fs.writeFile("msg.txt", "Hello gg Node.js!",(error)=>{
//  if(error){
//     return;
//  }
//  console.log("file created successfully");
// })

// read file
// fs.readFile("msg.txt", "utf-8", (error, data)=>{
//     if(error) return ;
//     console.log("content", data);
    
// })

// update content
// fs.appendFile("msg.txt","\nBest of Luck", (err)=>{
// if (err) return;
// console.log("updated");
// })


// delete file

// fs.unlink("msg.txt",(err)=>{
//     if (err) {
//         return err;
//     }
//     console.log("deleted success");
    
// })

// const createOrder = async ()=>{
//  try {
//     await fs.writeFile("order.txt", "orderId: 123, status: approved")

//     const data = await fs.readFile("order.txt", "utf-8")

//     await fs.writeFile("order.txt", `order report : \n ${data}`)
//     console.log("order created success fully");
    
//  } catch (error) {
//     console.log(error);
    
//  }
// }
// createOrder()


// Requirements:
// 1. customers naam ka folder create karo.
// 2. Uske andar customer.txt file create karo.
// 3. File mein ye data save karo:

// Customer ID: 101
// Name: Mosarof
// Status: Active
// 4. File ko dobara read karo.
// 5. Console mein complete customer details print karo.
// 6. Proper try/catch use karo.

// const storeCustomerDetails = async()=>{
//     try {
//             await fs.mkdir("customer", { recursive: true });
//             await fs.writeFile("customer/customer.txt", "Customer ID: 101\nName: Mir\nStatus: Active");
//             const report = await fs.readFile("customer/customer.txt","utf-8");
//             console.log(report);
            

//     } catch (error) {
//         console.log(error);
        
//     }

// }

// storeCustomerDetails()


//
// const readNWriteFile = async ()=>{
//     const files = await fs.readdir("project")
//     await fs.rename("order.txt", "orders.txt")
//     console.log(files);
    
// }
// readNWriteFile()


// 4. stat() – File information lena

const getFileInfo = async ()=>{
 const info = await fs.stat("orders.txt")
console.log("Is file:", info.isFile());
console.log("Is directory:", info.isDirectory());
console.log("Size:", info.size, "bytes");
console.log("create", info.birthtime);
}
getFileInfo()