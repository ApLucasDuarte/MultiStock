import { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { getProducts } from "../../services/productService";
import StatusBadge from "../../components/StatusBadge/StatusBadge";
import './ProductDetails.css';
import { ArrowLeft } from "lucide-react";
import { getChannels } from "../../services/channelService";

function ProductsDetails() {
  const {id} =useParams();
  const navigate = useNavigate();
  const[product,setProduct] = useState(null);
  const [channels, setChannels] = useState([]);
  const[loading, setLoading] = useState(true);
  const location = useLocation();
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadProduct() {
      try {
        const [productData, channelsData] = await Promise.all([
          getProducts(),
          getChannels()
        ])
        const selectedProduct = productData.find(
          (item) => String(item.id) === id
        )
        setProduct(selectedProduct || null)
        setChannels(channelsData)
      } catch (error) {
        console.error('Erro ao carregar produto:', error);
        setError(true);
      } finally {
        setLoading(false)
      }
    }
    loadProduct()
  }, [id])

  const associatedChannels = product?.channels?.map((association) => {
    const channel = channels.find(
      (item) => item.id === association.channelId
    )
    return {
      ...channel,
      listingStatus: association.listingStatus
    }
  }).filter((channel) => channel.id) || []

  if(loading){
    return (
    <div className = "product-details-loading">
      <p>Carregando produto... </p>
    </div>
  )
  }

  if(error){
    return(
      <div className="product-details-not-found">
        <h2>Erro ao carregar produto</h2>
        <p>Não foi possível carregar as informações. Tente novamente.</p>
        <button className="product-details-back"
        onClick={() => navigate('/products')}
        >
          <ArrowLeft size={14}/>Voltar para produtos
        </button>
      </div>
    );
  }

  if (!product) {
  return (
    <div className="product-details-not-found">
      <h2>Produto não encontrado</h2>
      <button className="product-details-back"
      onClick={() => navigate(location.state?.from ||'/products')}> <ArrowLeft size={14}/> Voltar para produtos</button>
    </div>
  )}

  return(
    <div className="product-details-page">
      <button className="product-details-back"
      onClick={()=> navigate(location.state?.from ||'/products')}>
       <ArrowLeft size={14}/> Voltar para produtos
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
      <section className="product-details-card">
        <h2>Canais de Venda</h2>
            {associatedChannels.length === 0 ? (
                <p className="product-channels-empty">
                  Este produto ainda não está associado a nenhum canal.
                </p>
              ) : (
                <div className="product-channels-list">
                  {associatedChannels.map((channel) => {
                    
                    return (
                      <div className="product-channel-item" key={channel.id}>
                        <div className="product-channel-info">
                          <strong>{channel.name}</strong>
                        </div>

                        <span className={`product-channel-status status-${channel.listingStatus}`}>
                          {channel.listingStatus === 'active'
                            ? 'Ativo'
                            : channel.listingStatus === 'paused'
                            ? 'Pausado'
                            : 'Inativo'}
                        </span>
                      </div>
                    )
                  })}
                </div>
              )}
      </section>
    </div>
  )
}

export default ProductsDetails;