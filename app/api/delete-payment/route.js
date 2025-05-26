import connectDb from "@/db/connectDb";
import Payment from "@/models/Payment";

export async function DELETE(request) {
  try {
    const { paymentId, username } = await request.json();
    
    await connectDb();
    
    // Verify the payment belongs to the requesting user
    const payment = await Payment.findOne({
      _id: paymentId,
      to_user: username
    });
    
    if (!payment) {
      return new Response(JSON.stringify({ 
        success: false, 
        message: "Payment not found or unauthorized" 
      }), {
        status: 404,
        headers: {
          'Content-Type': 'application/json'
        }
      });
    }
    
    await Payment.findByIdAndDelete(paymentId);
    
    return new Response(JSON.stringify({ 
      success: true,
      message: "Payment deleted successfully"
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
  } catch (err) {
    console.error("Delete payment error:", err);
    return new Response(JSON.stringify({ 
      success: false,
      message: "Server error" 
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
}