import mongoose from "mongoose";

let productSchema = mongoose.Schema({
    name: String,
    price: Number,
    stock: Number,
    category: {
    type: String,
    enum: ['Foods', 'Entertainment', 'Mobile']
},
    url: String,
    public_id: String
}, {
    timestamps: true
}
)

let ProductModel = mongoose.model('Product', productSchema);
export default ProductModel