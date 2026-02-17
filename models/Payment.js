import mongoose from "mongoose";
const { Schema, model, models } = mongoose;
const paymentSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    to_user: {
        type: String,
        required: true,
    },
    oid: {
        type: String,
        required: true,
        unique: true,
    },
    amount: {
        type: Number,
        required: true,
    },
    message: {
        type: String,
    },
    done: {
        type: Boolean,
        default: false,
    },
}, { timestamps: true });
export default mongoose.models.Payment || model('Payment', paymentSchema);