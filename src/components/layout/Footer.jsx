import Container from "./Container"

export default function Footer() {
  return (
    <footer className="border-t bg-gray-50 mt-16">
      <Container>
        <div className="py-10 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} ShopPro. All rights reserved.
        </div>
      </Container>
    </footer>
  )
}
