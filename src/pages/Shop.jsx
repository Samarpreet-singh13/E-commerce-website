import Container from "../components/layout/Container"
import ProductGrid from "../components/product/ProductGrid"
import { mockProducts } from "../utils/mockProducts"

export default function Shop() {
  return (
    <Container>

      <h1 className="text-3xl font-bold my-8">
        Shop Products
      </h1>

      <ProductGrid products={mockProducts} />

    </Container>
  )
}
