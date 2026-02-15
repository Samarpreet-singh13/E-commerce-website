import Layout from "../components/layout/Layout"
import Home from "../pages/Home"
import Shop from "../pages/Shop"
import Cart from "../pages/Cart"
import ProductDetails from "../pages/ProductDetail.jsx"

import { Routes, Route } from "react-router-dom"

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
        <Layout><Cart /></Layout>
      } />
      <Route path="/product/:id" element={
        <Layout><ProductDetails /></Layout>
      } />
    </Routes>
  )
}
