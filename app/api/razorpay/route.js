import { NextResponse } from "next/server";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils";
import Payment from "@/models/Payment";
import connectDB from "@/db/connectDB";
import Razorpay from "razorpay";
export async function POST(request) {
    await connectDB();
    let body = await request.formData();
    body = Object.fromEntries(body);
    let p = await Payment.findOne({ oid: body.razorpay_order_id});
    if (!p) {
        return NextResponse.json({success: false, message: "oredr id not found"});
    }
    let xx = validatePaymentVerification({"order_id": body.razorpay_order_id, "payment_id": body.razorpay_payment_id}, body.razorpay_signature, process.env.NEXT_PUBLIC_RAZORPAY_KEY_SECRET);
    if (xx) {
        const updatePayment = await Payment.findOneAndUpdate({ oid: body.razorpay_order_id }, {
            done: true,
        }, { new: true });
        return NextResponse.redirect(`${process.env.NEXT_PUBLIC_URL}/${updatePayment.to_user}?paymentDone=true`);
    }
    else {
        return NextResponse.json({success: false, message: "Payment verification failed"});
    }
}