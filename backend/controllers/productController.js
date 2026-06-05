const Product = require("../model/productModel");


const createProduct = async (req, res) => {
    try {
      const { name,description,price,image} = req.body;

      const product = await Product.create({
         name,description,price,image
      });

      res.status(201).json(product );
    } catch (error) {
        console.log(error);
        
      res.status(500).json({ message: error.message });
    }
  }


const getProducts = async(req,res)=>{
    try{
        const products = await Product.find();

        res.status(200).json(products);
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
};


const getProduct = async(req,res)=>{
    try{
        const product = await Product.findById(req.params.id);

        if(!product){
            return res.status(404).json({
                message:"Product not found"
            });
        }

        res.status(200).json(product);
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
};

 const updateProduct=async (req, res) => {
        try {
            const { id } = req.params;

            const updatedProduct = await Product.findByIdAndUpdate(
                id,
                req.body,
                {
                    new: true,
                    runValidators: true
                }
            );

            if (!updatedProduct) {
                return res.status(404).json({
                    message: "Product not found"
                });
            }

            return res.status(200).json({
                message: "Product updated successfully",
                product: updatedProduct
            });

        } catch (error) {
            console.error(error);
            return res.status(500).json({
                message: "Error updating product"
            });
        }
    };

 const deleteProduct = async (req, res) => {
        try {
            const { id } = req.params;

            const product = await Product.findByIdAndDelete(id);

            if (!product) {
                return res.status(404).json({
                    message: "Product not found"
                });
            }

            return res.status(200).json({
                message: "Product deleted successfully"
            });

        } catch (error) {
            console.error(error);
            return res.status(500).json({
                message: "Error deleting product"
            });
        }
    };


module.exports = {
    createProduct,
    getProducts,
    getProduct,
    updateProduct,
    deleteProduct
};