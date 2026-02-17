import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import Container from "../components/layout/Container"

export default function Cart() {

  const { cart, dispatch } =
    useContext(CartContext)

  return (
    <Container>
      <h1 className="text-3xl font-bold my-6">
        Cart
      </h1>
      {cart.items.map(item => (
        
        <div
          key={item.id}
          className="flex justify-between border p-4 mb-4"
        >
          <div>
            <h2>{item.title}</h2>
            <p>₹ {item.price}</p>
            <div className="flex gap-3 items-center">
              <button
                onClick={() =>
                  dispatch({
                    type: "DECREASE_QTY",
                    payload: item.id
                  })
                }
                className="bg-gray-200 px-3"
              >
                -
              </button>
              <p>{item.quantity}</p>
              <button
                onClick={() =>
                  dispatch({
                    type: "INCREASE_QTY",
                    payload: item.id
                  })
                }

                className="bg-gray-200 px-3"
              >
                +
              </button>
            </div>
          </div>
          <button
            onClick={() =>
              dispatch({
                type: "REMOVE_FROM_CART",
                payload: item.id
              })
            }
            className="text-red-500"
          >
            Remove
          </button>
        </div>
      )
      )}
    </Container>
  )
}
