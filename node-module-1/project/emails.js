import { sendEmail } from "./util.js";

const customers = [
  { name: "Mir", hasRole: true },
  { name: "Rahul", hasRole: false },
  { name: "Amit", hasRole: true },
  { name: "Priya", hasRole: true },
  { name: "John", hasRole: false },
  { name: "Sara", hasRole: true },
  { name: "David", hasRole: false },
  { name: "Ankit", hasRole: true },
  { name: "Neha", hasRole: false },
  { name: "Alex", hasRole: true },
];

export const sentBulkEmail = async ()=>{
    const results = await Promise.allSettled(
      customers.map((customer) => sendEmail(customer)),
    );
const sucessList = results.filter((result)=>result?.status == "fulfilled").map(result=>result.value)
const failList = results.filter((result) => result?.status == "rejected").map(result=>result.reason);

console.log(sucessList);
console.log(failList);

}