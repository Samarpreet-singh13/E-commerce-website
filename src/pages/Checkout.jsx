import { useContext, useState } from "react"
import Container from "../components/layout/Container"
import { CartContext } from "../context/CartContext"
import { useNavigate } from "react-router-dom"


export default function Checkout() {
    const navigate = useNavigate()
    const { cart } = useContext(CartContext)
    const [address, setAddress] = useState("")
    const [city, setCity] = useState("")
    const [pincode, setPincode] = useState("")

    const total = cart.items.reduce(
        (sum, item) =>
            sum + item.price * item.quantity,
        0
    )
    return (
        <Container>
            <h1 className="text-3xl font-bold my-6">
                Checkout
            </h1>
            <div className="grid md:grid-cols-2 gap-10">
                {/* LEFT SIDE → ADDRESS FORM */}
                <div>
                    <h2 className="text-xl font-semibold mb-4">
                        Shipping Address
                    </h2>
                    <input
                        placeholder="Address"
                        value={address}
                        onChange={(e) =>
                            setAddress(e.target.value)
                        }
                        className="border p-2 w-full mb-3"
                    />
                    <input
                        placeholder="City"
                        value={city}
                        onChange={(e) =>
                            setCity(e.target.value)
                        }
                        className="border p-2 w-full mb-3"
                    />
                    <input
                        placeholder="Pincode"
                        value={pincode}
                        onChange={(e) =>
                            setPincode(e.target.value)
                        }
                        className="border p-2 w-full mb-3"
                    />
                </div>

                {/* RIGHT SIDE → ORDER SUMMARY */}
                <div>
                    <h2 className="text-xl font-semibold mb-4">
                        Order Summary
                    </h2>
                    {
                        cart.items.map(item => (
                            <div
                                key={item.id}
                                className="flex justify-between mb-2"
                            >
                                <span>
                                    {item.title} x {item.quantity}
                                </span>
                                <span>
                                    ₹ {item.price * item.quantity}
                                </span>
                            </div>
                        ))
                    }
                    <hr className="my-3" />
                    <h3 className="text-xl font-bold">
                        Total: ₹ {total}
                    </h3>
                    <button
                        onClick={() => navigate("/success")}
                        className="bg-black text-white w-full py-3 mt-4"
                    >
                        Place Order
                    </button>
                </div>
            </div>
        </Container>
    )
}
