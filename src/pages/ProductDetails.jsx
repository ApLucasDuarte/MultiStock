import { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { getProducts } from "../services/productService";
import StatusBadge from "../components/StatusBadge/StatusBadge";
import './ProductDetails.css';
import { ArrowLeft } from "lucide-react";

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
    return (
    <div className = "product-details-loading">
      <p>Carregando produto... </p>
    </div>
  )
  }
  if (!product) {
  return (
    <div className="product-details-not-found">
      <h2>Produto não encontrado</h2>
      <button className="product-details-back"
      onClick={() => navigate(location.state?.from ||'/products')}>Voltar para produtos</button>
    </div>
  )}

  return(
    <div className="product-details-page">
      <button className="product-details-back"
      onClick={()=> navigate(location.state?.from ||'/products')}>
        Voltar para produtos
      </button>
    
      <section className="product-details-header">
        <div>
          <span className="product-details-category">
            {product.category}
          </span>
         <h1>{product.name}</h1>
         <p>{product.description}</p>
        </div>
       <StatusBadge
        quantity={product.quantity}
        minStock={product.minStock}
        />
      </section>
      
      <section className="product-details-card">
        <h2>Informaões do produto</h2>

        <div className="product-details-grid">
          <div className="product-details-item">
            <span>Preço de custo</span>
            <strong>R$ {(product.costPrice).toFixed(2)}</strong>
          </div>
          <div className="product-details-item">
            <span>Preço de venda</span>
            <strong>R$ {(product.salePrice).toFixed(2)}</strong>
          </div>
          <div className="product-details-item">
            <span>Estoque atual</span>
            <strong>{product.quantity} unidades</strong>
          </div>
          <div className="product-details-item">
            <span>Estoque mínimo</span>
            <strong>{product.minStock} unidades</strong>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProductsDetails;