import { NextResponse } from 'next/server';
import connectDb from "@/db/connectDb";
import Payment from '@/models/Payment'; // your Mongoose payment model

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      to_user,
      customerName,
      phoneNumber,
      loanAmount,
      interestRate,
      startDate,
      endDate
    } = body;

    // Calculate interest and total payment
    // Simple interest = Principal * Rate * Time (in years) / 100
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = diffTime / (1000 * 60 * 60 * 24);
    const timeInYears = diffDays / 365;

    const interestToBePaid = (loanAmount * interestRate * timeInYears) / 100;
    const totalAmount = parseFloat(loanAmount) + interestToBePaid;

    await connectDb();

    const newPayment = new Payment({
      to_user,
      customerName,
      phoneNumber,
      loanAmount,
      interestRate,
      startDate,
      endDate,
      interestToBePaid,
      totalAmount
    });

    await newPaymnt.save();

    return NextResponse.json({ success: true, message: "Loan record saved!", interestToBePaid, totalAmount });
  } catch (err) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}