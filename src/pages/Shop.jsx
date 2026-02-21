import Container from "../components/layout/Container"
import ProductGrid from "../components/product/ProductGrid"
import ProductSkeleton from "../components/ui/ProductSkeleton"
import { mockProducts } from "../utils/mockProducts"
import { useState, useEffect } from "react"

export default function Shop() {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All")
  const [sort, setSort] = useState("")
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    setTimeout(() => {
      setLoading(false)
    }, 1000)
  }, [])
  let filteredProducts = [...mockProducts]

  // SEARCH
  if (search) {
    filteredProducts = filteredProducts.filter(
      product =>
        product.title
          .toLowerCase()
          .includes(search.toLowerCase())
    )
  }

  // CATEGORY
  if (category !== "All") {
    filteredProducts = filteredProducts.filter(
      product =>
        product.category === category
    )
  }

  // SORT
  if (sort === "low") {
    filteredProducts.sort(
      (a, b) => a.price - b.price
    )
  }
  if (sort === "high") {
    filteredProducts.sort(
      (a, b) => b.price - a.price
    )
  }
  return (
    <Container>
      <h1 className="text-3xl font-bold my-6">
        Shop Products
      </h1>

      {/* FILTER UI */}
      <div className="flex gap-4 mb-6">
        <input
          placeholder="Search"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="border p-2"
        />
        <select
          onChange={(e) =>
            setCategory(e.target.value)
          }
          className="border p-2"
        >
          <option>All</option>
          <option>Electronics</option>
          <option>Sports</option>
          <option>Fashion</option>
        </select>
        <select
        onChange={(e) =>
           setSort(e.target.value)
          }
          className="border p-2"
        >
          <option value="">
            Sort
          </option>
          <option value="low">
            Price Low-High
          </option>
          <option value="high">
            Price High-Low
          </option>
        </select>
      </div>

      {/* SKELETON OR PRODUCTS */}
      {
        loading ?
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {
              [...Array(8)].map((_, i) => (
                <ProductSkeleton key={i} />
              ))
            }
          </div>
          :
          filteredProducts.length === 0 ?
            <p>No Products Found</p>
            :
            <ProductGrid products={filteredProducts} />
      }
    </Container>
  )
}
