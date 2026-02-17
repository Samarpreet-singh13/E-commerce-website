import { useContext, useState } from "react"
import { AuthContext } from "../context/AuthContext"
import Container from "../components/layout/Container"

export default function Login() {
    const { dispatch } =
        useContext(AuthContext)
    const [email, setEmail] =
        useState("")
    const [password, setPassword] =
        useState("")
    const handleLogin = () => {
        const fakeUser = {
            email
        }
        dispatch({
            type: "LOGIN",
            payload: fakeUser
        })
    }
    return (
        <Container>
            <h1 className="text-3xl my-6">
                Login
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
                onClick={handleLogin}
                className="bg-black text-white px-4 py-2"
            >
                Login
            </button>
        </Container>
    )
}
