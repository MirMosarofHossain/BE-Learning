import http from "node:http";

const server =  http.createServer((req, res) => {
  const url = req.url;
  console.log(url);
  switch (url) {
    case "/api/products":
        res.statusCode = 200;
      res.end("Here are all products");
      break;

    case "/api/users":
        res.statusCode = 200;
      res.end("all users");
      break;
    case "/api/orders":
        res.statusCode = 200;
      res.end("Here are all orders");
      break;
    default:
        res.statusCode = 404;
      res.end("not found 404");
  }
  // res.end("Welcome to my e-commerce backend!");
});

server.listen(3000, () => {
  console.log("server runnnning");
});
