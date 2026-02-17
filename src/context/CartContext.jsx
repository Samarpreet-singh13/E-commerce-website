import { createContext } from "react"
import { cartReducer } from "./reducer/cartReducer"
import { useReducer, useEffect } from "react"


export const CartContext = createContext()

const initialState = {

  items: JSON.parse(localStorage.getItem("cartItems")) || []

}

export const CartProvider = ({ children }) => {

  const [state, dispatch] = useReducer(
    cartReducer,
    initialState
  )
  useEffect(() => {

  localStorage.setItem(
    "cartItems",
    JSON.stringify(state.items)
  )

}, [state.items])


  return (

    <CartContext.Provider
      value={{
        cart: state,
        dispatch
      }}
    >

      {children}

    </CartContext.Provider>

  )

}
