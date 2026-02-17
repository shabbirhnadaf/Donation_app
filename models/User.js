import mongoose from "mongoose";
const { Schema, model, models } = mongoose;
const userSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    username: {
        type: String,
        required: true,
        unique: true,
    },
    profilePicture: {
        type: String,
    },
    coverPhoto: {
        type: String,
    },
}, { timestamps: true });
export default mongoose.models.User || model('User', userSchema);