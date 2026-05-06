const getProduct=(req,res)=>{
    res.send("Fetching all products");

}
const getProductId=(req,res)=>{
       const id = req.params.id;
     res.send(`Fetching product with ID: ${id}`);
}
const postProduct=(req,res)=>{
    res.send("Adding a new product");
}


module.exports={
    getProduct,
    getProductId,
    postProduct

}