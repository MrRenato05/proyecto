import { getProducts } from "../api/products"


export default function ProductList() {

const  [products, setProducts] = usestate([])

const loadProducts = async() => {
    const response = await getProducts()
    console.log(response.data)
}

useEffect(() => {
    loadProducts()
}, [])


loadProducts()
  return (
    <div classname='mt-8'>
        <h1 className='text-3x1 font-bold text-sky-900'>Productos disponibles</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 mt-5 gap-5">
          { products.map(product =>(
            <div key={product.id}className= 'bg-sky-900 p-4 rounded-lg shadow'>
            <p>{product.estudiante}</p>
            <p>{product.cedula}</p>
            <p>{product.email}</p>
            </div>
          ))}
        </div>
    </div>
  )
}
