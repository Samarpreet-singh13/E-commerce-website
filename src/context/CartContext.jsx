import { createContext, useReducer } from "react"
import { cartReducer } from "./reducer/cartReducer"

export const CartContext = createContext()

const initialState = {

  items: []

}

export const CartProvider = ({ children }) => {

  const [state, dispatch] = useReducer(
    cartReducer,
    initialState
  )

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
