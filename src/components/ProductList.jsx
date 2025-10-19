export default function ProductList() {

const loadProducts = async() => {
    const response = await getProducts()
    console.log(response)
}

  return (
    <div>ProductList</div>
  )
}
