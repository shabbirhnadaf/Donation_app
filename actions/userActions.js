"use server"
import Razorpay from "razorpay";
import Payment from "@/models/Payment";
import connectDB from "@/db/connectDB";
import User from "@/models/User";


export const initiate = async (amount, to_username, paymentform) => {
    await connectDB();
    var instance = new Razorpay({
        key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        key_secret: process.env.NEXT_PUBLIC_RAZORPAY_KEY_SECRET,
    });
    let x = await instance.orders.create({
        amount: amount * 100,
        currency: "INR",
        receipt: `receipt_order_${Math.random() * 1000}`,
    });
    let user = await User.findOne({username: to_username});
    await Payment.create({oid: x.id, name: paymentform.name, to_user: to_username, amount: amount, message: paymentform.message});
    return x;
}
export const fetchuser = async (username) => {
    await connectDB();
    let u = await User.findOne({username: username});
    if(!u){
        throw new Error("User not found. please login again.");
    }
    let user = u.toObject({flattenObjectIds: true});
    return user;
}
export const fetchpayments = async (to_username) => {
    await connectDB();
    let user = await User.findOne({username: to_username});
    let payments = await Payment.find({to_user: to_username, done: true}).sort({amount: -1}).limit(6);
    return payments.map((payment) => payment.toObject({flattenObjectIds: true}));
}
export const updateProfile = async (currentUsername, data) => {
    await connectDB();
    const user = await User.findOne({username: currentUsername});
    if(!user){
        throw new Error("User not found");
    }
    if(data.email !== user.email){
        throw new Error("Email cannot be changed");
    }
    if(currentUsername !== data.username){
        let existingUser = await User.findOne({username: data.username});  
        if(existingUser){
            throw new Error("Username already taken");
        }
        await Payment.updateMany({to_user: currentUsername}, {$set: {to_user: data.username}});
    }    
    let updatedUser = await User.findOneAndUpdate({username: currentUsername}, {
        name: data.name?.trim() || user.name,
        username: data.username?data.username.trim() : user.username,
        razorpayKeyId: data.razorpayKeyId?data.razorpayKeyId.trim() : user.razorpayKeyId,
        razorpayKeySecret: data.razorpayKeySecret?data.razorpayKeySecret.trim() : user.razorpayKeySecret
    }, {new: true});
    return updatedUser.toObject({flattenObjectIds: true});
}