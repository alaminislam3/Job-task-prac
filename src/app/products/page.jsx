import dbconnect , { collectionNameObj } from "@/lib/dbconnect";
import Image from "next/image";
import Link from "next/link";

export default async function ProductPage() {
  const coffeeCollection = dbconnect(collectionNameObj.productCollection);
  const data = await coffeeCollection.find({}).toArray();
  // console.log(data);

  return (
    <div className="container mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-10 text-brown-800">
        ☕ Our Coffee Collection
      </h2>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.map((item) => (
          <div
            key={item._id}
            className="border rounded-2xl shadow-md hover:shadow-xl transition bg-white overflow-hidden"
          >
            {/* Coffee Image */}
            {item.img && item.img.startsWith("http") ? (
              <div className="h-80 w-full relative">
                <Image
                  src={item.img}
                  alt={item.name ||"coffee photo"}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="h-56 w-full flex items-center justify-center bg-gray-200 rounded-t-2xl">
                <p className="text-gray-500">No Image Available</p>
              </div>
            )}

            {/* Coffee Details */}
            <div className="p-5 space-y-3">
              <h4 className="text-xl font-semibold text-gray-800">
                {item.name}
              </h4>
              <p className="text-sm text-black">{item.description}</p>
              <p className="text-lg font-bold text-black">
                ${item.price}
              </p>

              {/* Details Button */}
              <div className="pt-4">
                <Link href={`newproducts/${item._id}`}>
                <button className="w-full bg-black hover:bg-brown-900 text-white py-2 px-4 rounded-lg transition">
                  View Details
                </button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
