import { createContext, useReducer, useEffect } from "react"
import { authReducer } from "./reducer/authReducer"

export const AuthContext = createContext()

const initialState = {

  user: JSON.parse(
    localStorage.getItem("user")
  ) || null

}


export const AuthProvider = ({ children }) => {

  const [state, dispatch] =
    useReducer(authReducer, initialState)


  useEffect(() => {

    localStorage.setItem(
      "user",
      JSON.stringify(state.user)
    )

  }, [state.user])


  return (

    <AuthContext.Provider

      value={{
        user: state.user,
        dispatch
      }}

    >

      {children}

    </AuthContext.Provider>

  )

}
