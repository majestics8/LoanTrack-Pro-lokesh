import { NextResponse } from 'next/server';
import connectDb from "@/db/connectDb";
import Payment from '@/models/Payment'; // your Mongoose payment model

export async function POST(request) {
  try {
    const body = await request.json();
    console.log("Received Body:", body); // ✅ Log the incoming data

    const {
      to_user,
      customerName,
      phoneNumber,
      loanAmount,
      interestRate,
      startDate,
      endDate
    } = body;

    // // Validate required fields
    // if (!to_user || !customerName || !phoneNumber || !loanAmount || !interestRate || !startDate || !endDate) {
    //   console.error("Missing fields");
    //   return NextResponse.json({ success: false, message: "Missing required fields" }, { status: 400 });
    // }

    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = diffTime / (1000 * 60 * 60 * 24);
    const timeInYears = diffDays / 365;

    const loanAmountNum = parseFloat(loanAmount);
    const interestRateNum = parseFloat(interestRate);
    const interestToBePaid = (loanAmountNum * interestRateNum * timeInYears) / 100;
    const totalAmount = loanAmountNum + interestToBePaid;

    await connectDb();
    console.log("Connected to DB"); // ✅ Confirm DB connection

    const newPayment = new Payment({
      to_user,
      customerName,
      phoneNumber,
      loanAmount: loanAmountNum,
      interestRate: interestRateNum,
      startDate,
      endDate,
      interestToBePaid,
      totalAmount,
    });

    const saved = await newPayment.save();
    console.log("Saved:", saved); // ✅ Confirm it's saved

    return NextResponse.json({ success: true, message: "Loan record saved!", interestToBePaid, totalAmount });
  } catch (err) {
    console.error("Error saving payment:", err); // ✅ Show error details
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}
