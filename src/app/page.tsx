import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center text-center p-6">
      {/* Hero Section */}
      <h1 className="text-5xl font-bold text-blue-800 mb-4">
        Welcome to School Bags Store
      </h1>
      <p className="text-lg text-gray-700 max-w-2xl mb-8">
        Discover high-quality, stylish, and durable school bags for students of all ages.
        Perfect for school, college, and everyday use.
      </p>

      {/* Product Image */}
      <Image
        src="/bag.jpg"
        alt="School Bag"
        width={500}
        height={400}
        className="rounded-lg shadow-lg mb-8"
      />

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mt-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-blue-700">Durable</h2>
          <p className="text-gray-600 mt-2">
            Made with strong materials to last long, even with daily school use.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-blue-700">Spacious</h2>
          <p className="text-gray-600 mt-2">
            Multiple compartments for books, bottles, and stationery.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-blue-700">Stylish</h2>
          <p className="text-gray-600 mt-2">
            Trendy designs and colors that students love.
          </p>
        </div>
      </div>
    </div>
  );
}
