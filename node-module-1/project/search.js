let controller;

export const searchProduct = async (query)=>{

    if (controller) {
        controller.abort()
    }

    controller = new AbortController()

    try {
        const res = await fetch(`https://dummyjson.com/products/search?q=${query}`, {signal:controller.signal});
        const result = await res.json()
        console.log(result);        
    } catch (error) {
         if (error.name === "AbortError") {
           console.log("Previous request cancelled!");
         } else {
           console.log("Error:", error.message);
         }
    }
}