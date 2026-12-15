import { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { getProducts } from "../services/productService";
import StatusBadge from "../components/StatusBadge/StatusBadge";

function ProductsDetails() {
  const {id} =useParams();
  const navigate = useNavigate();
  const[product,setProduct] = useState(null);
  const[loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    async function loadProduct() {
      try {
        const data = await getProducts()
        const selectedProduct = data.find(
          (item) => String(item.id) === id
        )
        setProduct(selectedProduct || null)
      } catch (error) {
        console.error('Erro ao carregar produto:', error)
      } finally {
        setLoading(false)
      }
    }
    loadProduct()
  }, [id])


  if(loading){
    return <p>Carregando produto... </p>
  }
  if (!product) {
  return (
    <div>
      <h2>Produto não encontrado</h2>
      <button onClick={() => navigate( location.state?.from ||'/products')}>Voltar para produtos</button>
    </div>
  )}

  return(
    <div>
      <button onClick={()=> navigate('/products')}>
        Voltar para produtos
      </button>

      <h1>{product.name}</h1>
      <StatusBadge
        quantity={product.quantity}
        minStock={product.minStock}
      />
      <p>{product.description}</p>
      <p>Categoria: {product.category}</p>
      <p>Preço de custo: R$ {product.costPrice}</p>
      <p>Preço de venda: R$ {product.salePrice}</p>
      <p>Estoque: {product.quantity}</p>
      <p>Estoque mínimo: {product.minStock}</p>
    </div>
  )
}

export default ProductsDetails;