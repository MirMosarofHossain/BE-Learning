 export const adminCheck = (req, res,next)=>{
     if(req.role !== "admin"){
     return   res.status(403).json({
            msg:"access denid"
        })
     }

     next()

}