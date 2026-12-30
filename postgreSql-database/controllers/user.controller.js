import { getAllUsers } from "../services/userServices.js"

export const getUserController = async (req , res)=>{
    try {
        const result = await getAllUsers();
        res.status(200).json({
            ...result,
            msg: "fetched sucess"
        })
    } catch (error) {
        res.status(500).json({
          msg: "fetched faild",
        });
    }


}