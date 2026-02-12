// models/Order.js
import mongoose from 'mongoose';
const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  quantity: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  orderDate: { type: Date, required: true, default: Date.now },
  refunded: { type: Boolean, default: false },
  refundDate: { type: Date }
}, {
  timestamps: true
});

const Order = mongoose.model('Order', orderSchema);

export default Order;
