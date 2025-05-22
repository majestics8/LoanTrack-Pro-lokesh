import { NextResponse } from 'next/server';
import connectDb from "@/db/connectDb";
import Payment from '@/models/Payment'; // your Mongoose payment model

export async function POST(request) {
  try {
    const body = await request.json();
    // const { username, name, message, amount } = body;
    const { to_user, name, message, amount } = body;

    await connectDb();
    const newPayment = new Payment({ to_user, name, message, amount });
    // const newPayment = new Payment({ username, name, message, amount });
    await newPayment.save();

    return NextResponse.json({ success: true, message: "Payment saved!" });
  } catch (err) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}
