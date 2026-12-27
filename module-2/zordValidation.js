import express from "express"
import {z} from "zod";

export const validateUser = z.object({
  name: z.string().min(3, "minimum char should be 3"),
  email: z.email("enter valid email"),
  age: z.number().min(18, "age should be 18 or more"),
  password: z
    .string()
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}$/,
      "Password must contain at least 8 characters, one uppercase, one lowercase, one number and one special character",
    ),
});

const app = express();

app.use(express.json());

app.get("/",(req , res)=>{
  const user = {
    name: "mir",
    email: "mir@gmail.co",
    age: 26,
    password: "Moni@1234"
  }
  try {
      const result = validateUser.safeParse(user);
      console.log(result);

      res.status(200).json({
        mas: "lol",
        data: result.data
      });
  } catch (error) {
     if (error instanceof z.ZodError) {
       return res.status(400).json({
         success: false,
         message: "Validation failed",
         errors: error.issues,
       });
     }

     return res.status(500).json({
       success: false,
       message: "Internal server error",
     });
  }

  
})

app.listen(8000,()=>{
    console.log("listening");
    
})

