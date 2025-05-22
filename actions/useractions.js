"use server"

import Payment from "@/models/Payment"
import connectDb from "@/db/connectDb"
import User from "@/models/User"

export const fetchuser = async (username) => {
    await connectDb()
    // console.log(username)
    let u = await User.findOne({ username: username })
    let user = u.toObject({ flattenObjectIds: true })
    return user
}

// export const fetchpayments = async (username) => {
//     await connectDb()
//     // find all payments sorted by decreasing order of amount and flatten object ids
//     let p = await Payment.find({ to_user: username, done:true }).sort({ amount: -1 }).limit(10).lean()
//     return p
// }

export const fetchpayments = async (username) => {
    await connectDb()

    let payments = await Payment.find({ to_user: username })
        .sort({ amount: -1 })
        // .limit(10)
        .lean()

    // Convert _id and Date fields to strings
    const plainPayments = payments.map((p) => ({
        ...p,
         _id: p._id.toString(),
        startDate: p.startDate?.toISOString(),
        endDate: p.endDate?.toISOString(),
        createdAt: p.createdAt?.toISOString(),
        updatedAt: p.updatedAt?.toISOString(),
    }))

    return plainPayments
}


