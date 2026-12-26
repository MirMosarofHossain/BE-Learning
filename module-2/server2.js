import http from "node:http"
import { createOrder, getAllOrders, getOrderById } from "./orderService.js";

const server2 = http.createServer(async(req, res)=>{
    const url = req.url
    const method = req.method
    const parts = url.split("/")
    if (url == "/api/order" && method == "POST") {
        let body = "";
        req.on("data",(chunk)=>{
            body += chunk;
        });

        req.on("end", async()=>{
            try {
                const data = JSON.parse(body);
                const newOrder = { ...data, createdAt: Date.now() };
                console.log(newOrder);
                const successData = await createOrder(newOrder);
                res.writeHead(201, {
                  "Content-Type": "application/json",
                });
                res.end(JSON.stringify({
                    msg: "Order created successfully",
                    data: successData [successData.length - 1]
                }))
            } catch (error) {
                res.writeHead(400, {
                  "Content-Type": "application/json",
                });
                res.end(
                  JSON.stringify({
                    message: "Invalid JSON",
                  }),
                );
            }
            

        })
    }
    else if(url == '/api/orders' && method == "GET"){
        try {

            const allOrders = await getAllOrders()
            res.writeHead(400, {
              "Content-Type": "application/json",
            });
            res.end(JSON.stringify({
                msg:"success",
                data: allOrders
            }));
        } catch (error) {
            
        }
   
    }else if(parts.length > 2  && parts.includes('orders') ){
        const id = Number(parts[parts.length - 1])
        const data = await getOrderById(id)
        console.log(id, "id", data);
        

        res.writeHead(200, {
            "content-type" : "application/json"
        })
        res.end(JSON.stringify({
            msg: "success",
            data: data
        }))

    }
    else{
        res.writeHead(400, {
          "Content-Type": "application/json",
        });
        res.end("Not found 404")
    }

})

server2.listen(3001, ()=>{
    console.log("server2 running..");
    
})