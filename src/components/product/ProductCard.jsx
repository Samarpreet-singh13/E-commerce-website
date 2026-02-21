import { Link } from "react-router-dom"

export default function ProductCard({ product }) {
  return (
    
    <Link to={`/product/${product.id}`}>
      <div className="border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition">

        <div className="aspect-square overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover hover:scale-105 transition"
          />
        </div>

        <div className="p-4 space-y-2">

          <p className="text-sm text-gray-500">
            {product.category}
          </p>

          <h3 className="font-semibold text-lg">
            {product.title}
          </h3>

          <p className="text-xl font-bold">
            ₹ {product.price}
          </p>

        </div>

      </div>

    </Link>
  )
}
