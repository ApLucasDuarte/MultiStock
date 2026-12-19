import { AlertTriangle, Boxes, Package, ShoppingCart } from "lucide-react"
import PageHeader from "../../components/PageHeader/PageHeader"
import StatCard from "../../components/StatCard/StatCard"
import './Dashboard.css'
import StatusBadge from "../../components/StatusBadge/StatusBadge"
import FeedbackAlert from "../../components/FeedbackAlert/FeedbackAlert"
import { useEffect, useState } from "react"
import { getProducts } from "../../services/productService"
import {getSales} from "../../services/saleService"
import {getChannels} from "../../services/channelService"
import Table from '../../components/Table/Table'
import { useNavigate, useLocation } from "react-router-dom"

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [channels, setChannels] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  //Total de produtos
  const totalStock = products.reduce((total, item) => total+item.quantity, 0);
  //Produtos com o estoque baixo
  const lowStock = products.filter((item) => 
    {
     return item.quantity <= item.minStock && item.quantity > 0
    })
  //Quantidade de vendas por Canal
  const channelTotal = channels.map((channel) => {
    const total = sales.filter((sale) => sale.channelId === channel.id).length;
    return {
      id: channel.id,
      name: channel.name,
      total
    }
  })
  
  useEffect (() => {
    async function loadProducts(){
      try{
        const data = await getProducts()
        setProducts(data)
      } catch(error){
        console.error('Erro ao carregar produtos: ', error)
      }
    }
    loadProducts()
   },[])
   
  useEffect(()=> {
    async function loadSales(){
      try{
        const data = await getSales()
        setSales(data)
      } catch(error){
        console.error('Erro ao carregar as vendas: ', error)
      }
    }
    loadSales()
  }, [])

  useEffect (() =>{
    async function loadChannels() {
      try{
        const data = await getChannels()
        setChannels(data)
      } catch(error){
        console.error('Erro ao carregar Canais: ', error)
      }
    }
    loadChannels()
  },[])


   const columns =[
    {key:'name', label:'Produto'},
    {key:'category', label: 'categoria'},
    {key:'quantity' , label: 'Estoque'},
    {key:'salePrice' , label: 'Preço de venda', render: (product) => 
    `R$ ${(product.salePrice).toFixed(2)}`},
  ]

  return (
    <div className="dashboard">
      <PageHeader
      title="Dashboard"
      description="Veja seu Dashboard"
      >
      </PageHeader>
      <section className="dashboard-cards">
        <StatCard
        title="Total de produtos"
        value= {products.length}
        icon={Package}
        description="Produtos cadastrados"
        />
        
        <StatCard
        title="Unidades em estoque"
        value= {totalStock}
        icon={Boxes}
        description="Unidades disponíveis"
        />

        <StatCard
        title="Vendas"
        value={sales.length}
        icon={ShoppingCart}
        description="Vendas realizadas"
        />

        <StatCard
        title="Estoque baixo"
        value= {lowStock.length}
        icon={AlertTriangle}
        description="Reabastecer"
        />

      </section>
      <section className="dashboard-section">
        <h2>Produtos que estão com o estoque baixo</h2>
        <Table
        columns={columns}
        data={lowStock}
        onRowClick={(product)=> 
          navigate(`/products/${product.id}`,
            {state: {from: location.pathname}}
          )}
        emptyMessage="Todos os produtos estão com estoque disponível!"
        />
      </section>
    </div>
  )
}

export default Dashboard