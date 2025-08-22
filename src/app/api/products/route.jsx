import dbConnect from "@/lib/dbconnect";
import { ObjectId } from "mongodb";

export async function POST(req) {
  try {
    const body = await req.json();

    const db = await dbConnect("Newcoffee"); // এখানে database name দাও
    const productCollection = db.collection("coffeeKhao");

    const newProduct = {
      name: body.name,
      description: body.description,
      price: parseFloat(body.price),
      img: body.img,
      createdAt: new Date(),
    };

    const result = await productCollection.insertOne(newProduct);

    return new Response(
      JSON.stringify({ message: "Product Added", insertedId: result.insertedId }),
      { status: 201 }
    );
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
