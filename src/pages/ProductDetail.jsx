import { useParams } from "react-router-dom"
import { mockProducts } from "../utils/mockProducts"
import Container from "../components/layout/Container"
import { useCart } from "../hooks/useCart"
import toast from "react-hot-toast"

export default function ProductDetails() {
  const { id } = useParams()
  const { dispatch } = useCart()
  const product = mockProducts.find(
    p => p.id === Number(id)
  )
  if (!product) {
    return <div>Product not found</div>
  }
  return (
    <Container>
      <div className="grid md:grid-cols-2 gap-10 my-10">
        <img
          src={product.image}
          alt={product.title}
          className="rounded-xl"
        />
        <div className="space-y-4">
          <p>
            {product.category}
          </p>
          <h1 className="text-3xl font-bold">
            {product.title}
          </h1>
          <p className="text-2xl">
            ₹ {product.price}
          </p>
          <button
            onClick={() => {
              dispatch({
                type: "ADD_TO_CART",
                payload: product
              })
              toast.success("Added to Cart")
            }}
            className="bg-black text-white px-6 py-3 rounded"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Container>
  )
}
