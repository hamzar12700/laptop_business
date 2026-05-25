import ProductModel from "../models/Products.js";
import uploadFile from "../utils/fileUpload.js";
import cloudinary from "../utils/cloudinary.js";


export async function PostProduct(req, res) {
    const { name, price, stock, category } = req.body
    try {

        if (!req.file) {
            return res.status(400).send({ msg: "No image uploaded" });
        }
        const result = await uploadFile(req.file)


        let product = await ProductModel.create({
            name,
            price,
            stock,
            category,
            url: result.secure_url,
            public_id: result.public_id
        });

        console.log("FILE:", req.file);
console.log("BODY:", req.body);

        return res.send({
            msg: "product inserted successfully",
            data: product
        })
    } catch (error) {
        console.log(error.message);
        return res.send({
            msg: "product not upload",
            error: error.message
        })
    }
}




export async function DeleteProduct(req, res) {
    const { id } = req.params;

    try {
        const product = await ProductModel.findById(id);

        if (!product) {
            return res.status(404).send({ msg: "Product not found" });
        }

        if (product.public_id) {
            await cloudinary.uploader.destroy(product.public_id);
        }

        await ProductModel.findByIdAndDelete(id);

        return res.send({
            msg: "Product + Image deleted successfully"
        });

    } catch (error) {
        return res.status(500).send({
            msg: "Something went wrong",
            error: error.message
        });
    }
}


export async function ProductData(req, res) {
    try {
        let deleteProduct = await ProductModel.find({});

        return res.send({
            msg: "There is an All Data Showed",
            data: deleteProduct
        })
    } catch (error) {
        console.log(error.message);
        return res.send({
            msg: "something went wrong",
            error: error.message
        })
    }
}

export async function UpdateProduct(req, res) {
    try {
        const { id } = req.params;

        const updated = await ProductModel.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        );

        res.send({
            msg: "Product updated",
            data: updated
        });

    } catch (error) {
        res.status(500).send({
            msg: "Update failed",
            error: error.message
        });
    }
}