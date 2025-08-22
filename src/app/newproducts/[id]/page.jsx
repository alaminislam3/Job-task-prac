import dbConnect, { collectionNameObj } from "@/lib/dbconnect";
import { ObjectId } from "mongodb";

export const revalidate = 0; // Disable cache

export default async function newproductdetails({ params }) {
  // ID valid কিনা check
  if (!ObjectId.isValid(params.id)) {
    return <p>Invalid Product ID</p>;
  }

  const coffeeCollection = dbConnect(collectionNameObj.productCollection);

  let product;
  try {
    product = await coffeeCollection.findOne({
      _id: new ObjectId(params.id),
    });
  } catch (error) {
    console.error("DB Error:", error);
    return <p>Something went wrong!</p>;
  }

  if (!product) {
    return <p>Product not found</p>;
  }

  return (
    <div className="container mx-auto px-4 py-10 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-6">
        {product.name}
      </h2>

      {product.img ? (
        <img
          src={product.img}
          alt={product.name}
          className="w-96 h-96 object-cover rounded-lg mx-auto"
        />
      ) : (
        <div className="w-96 h-96 bg-gray-200 flex items-center justify-center mx-auto">
          <p>No Image Available</p>
        </div>
      )}

      <div className="text-center mt-6 space-y-3">
        <p className="text-lg text-gray-700">{product.description}</p>
        <p className="text-2xl font-bold text-black">${product.price}</p>
      </div>
    </div>
  );
}
