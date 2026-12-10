import mongoose, { Schema } from "mongoose";

const CreateCart = new Schema({
    userId: { type: String, required: true },
    products: [
      {
        productId: {
          type: String,
        },
        quantity: {
          type: Number,
          default: 0,
        },
      },
    ],
  }, { timestamps: true });

export default  mongoose.model("Cart",CreateCart)