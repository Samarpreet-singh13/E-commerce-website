import Layout from "../components/layout/Layout"
import Home from "../pages/Home"
import Shop from "../pages/Shop"
import Cart from "../pages/Cart"
import ProductDetails from "../pages/ProductDetail.jsx"
import Login from "../pages/Login"
import Register from "../pages/Register"
import { Routes, Route } from "react-router-dom"
import ProtectedRoute from "./ProtectedRoutes.jsx"
import Checkout from "../pages/Checkout"
import OrderSuccess from "../pages/OrderSuccess"


export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={
        <Layout><Home /></Layout>
      } />
      <Route path="/shop" element={
        <Layout><Shop /></Layout>
      } />
      <Route path="/cart" element={
        <Layout>
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        </Layout>
      } />
      <Route path="/product/:id" element={
        <Layout><ProductDetails /></Layout>
      } />
      <Route path="/login" element={
        <Layout><Login /></Layout>
      } />
      <Route path="/register" element={
        <Layout><Register /></Layout>
      } />
      <Route path="/checkout" element={
        <Layout>
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        </Layout>
      } />
      <Route path="/success" element={
        <Layout>
          <OrderSuccess />
        </Layout>
      } />
    </Routes>
  )
}
