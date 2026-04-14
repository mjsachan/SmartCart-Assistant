const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    product_id: Number,
    name: String,
    price: Number,
    keywords: [String]
});

module.exports = mongoose.model('Product', ProductSchema);