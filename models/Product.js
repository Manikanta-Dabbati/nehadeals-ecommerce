// models/Product.js
import mongoose from 'mongoose';

const reviewSchema = mongoose.Schema({
    author: { type: String, required: true },
    rating: { type: Number, default: 5 },
    text: { type: String, required: true },
}, {
    timestamps: true,
});

const productSchema = mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true, default: 0 },
    imageUrl: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    rating: { type: Number, required: true, default: 0 },
    reviews: [reviewSchema],
}, {
    timestamps: true,
});

const Product = mongoose.model('Product', productSchema);
export default Product;