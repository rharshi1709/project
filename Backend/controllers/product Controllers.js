import Product from '../model/productModel.js'
export const getallProducts = async (req,res)=>{
    try{
        //const products = await Product.find({},{"name":1,"price":1,"stock":1,"_id":0}) //fetch all products
        const products = await Product.find()
        const newData = products.map((product)=>{
            return{
                "product_name":product.name,
                "product_category":product.category,
                "product_price":product.price,
                "product_Availability":product.stock
            }
        })
        res.status(200).json({
            message:"Products fetched successfully!",
            data:newData
        });
    }
    catch(err){
      res.status(500).json({
        message:"failed to fetch products",
        err:err.message
      });

    }
}

export const addProduct =async (req,res)=>{
        try{
            const data =new Product(req.body)
            const savedData =await data.save()
            res.status(201).json({
                "maessage":"Product added",
                savedData
            })
        }
        catch(err){
            console.log(err)
            res.status(400).json({
                "message":"Failed to add Product"
            })
        }
}
export const deleteProduct =async (req ,res)=>{
    const {id}=req.params;
    const deleteProduct=await Product.findOneAndDelete({"_id":id})
    if (deleteProduct){
        res.status(200).json({
            "message":"Product Deleted successfully",
            deleteProduct
        })
    }
    else{
        res.status(500).json({
            "message":"No Product Found to delete"
        })
    }
} 
