import mongoose from 'mongoose';

const PaymentSchema = new mongoose.Schema({
    to_user: { type: String, required: true },   // user to whom loan belongs
    customerName: { type: String, required: true },
    // number: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    loanAmount: { type: Number, required: true },
    interestRate: { type: Number, required: true },  // Annual interest rate in %
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    interestToBePaid: { type: Number },
    totalAmount: { type: Number },   // loanAmount + interestToBePaid
}, { timestamps: true });

export default mongoose.models.Payment || mongoose.model("Payment", PaymentSchema);



// import mongoose from 'mongoose';

// const PaymentSchema = new mongoose.Schema({
//     to_user: String,
//     // username: String,
//     name: String,
//     message: String,
//     amount: Number,
//     createdAt: {
//         type: Date,
//         default: Date.now,
//     }
// });

// export default mongoose.models.Payment || mongoose.model("Payment", PaymentSchema);
