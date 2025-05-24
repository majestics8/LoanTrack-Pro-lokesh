import { MongoClient } from "mongodb";
import { NextResponse } from "next/server";

export async function GET(request) {
  const query = request.nextUrl.searchParams.get("query");

  const uri = "mongodb+srv://theomhatwar:Om2004%40%40%40%40@cluster0.xpfjkuf.mongodb.net/";
  const client = new MongoClient(uri);

  try {
    const database = client.db("bank");
    const customers = database.collection("customers");

    const matchedCustomers = await customers
      .find({ customerName: { $regex: query, $options: "i" } })
      .toArray();

    return NextResponse.json({ success: true, customers: matchedCustomers });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message });
  } finally {
    await client.close();
  }
}
