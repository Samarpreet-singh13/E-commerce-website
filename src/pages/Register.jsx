import { useContext, useState } from "react"
import { AuthContext } from "../context/AuthContext"
import Container from "../components/layout/Container"
import { useNavigate } from "react-router-dom"

export default function Register() {
  const { dispatch } =
    useContext(AuthContext)
  const navigate = useNavigate()
  const [email, setEmail] =
    useState("")
  const [password, setPassword] =
    useState("")
  const handleRegister = () => {
    const fakeUser = {
      email
    }
    dispatch({
      type: "LOGIN",
      payload: fakeUser
    })
    navigate("/")
  }
  return (
    <Container>
      <h1 className="text-3xl my-6">
        Register
      </h1>
      <input
        placeholder="Email"
        onChange={(e) =>
          setEmail(e.target.value)
        }
        className="border p-2 block mb-3"
      />
      <input
        placeholder="Password"
        type="password"
        onChange={(e) =>
          setPassword(e.target.value)
        }
        className="border p-2 block mb-3"
      />
      <button
        onClick={handleRegister}
        className="bg-black text-white px-4 py-2"
      >
        Register
      </button>
    </Container>
  )
}
