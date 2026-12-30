import poll from "../config/db.js"

export const getAllUsers = async()=>{
  const result = await poll.query("SELECT * FROM users");
  console.log(result.rows);
  
  return {
    data: result.rows,
    total: result.rowCount
  }
}