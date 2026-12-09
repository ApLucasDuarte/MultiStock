import { AlertTriangle, Boxes, Package, ShoppingCart } from "lucide-react"
import PageHeader from "../components/PageHeader/PageHeader"
import StatCard from "../components/StatCard/StatCard"
import './Dashboard.css'
import StatusBadge from "../components/StatusBadge/StatusBadge"
import FeedbackAlert from "../components/FeedbackAlert/FeedbackAlert"
import { useEffect, useState } from "react"
import { getProducts } from "../services/productService"
import Table from '../components/Table/table'

function Dashboard() {
  const [products, setProducts] = useState([]);
  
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
 
   const columns =[
    {key:'name', label:'Produto'},
    {key:'category', label: 'categoria'},
    {key:'quantity' , label: 'Estoque'},
    {key:'salePrice' , label: 'Preço de venda'},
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
        title="Ttoal de produtos"
        value= {products.length}
        icon={Package}
        description="Produtos cadastrados"
        />
        
        <StatCard
        title="Unidades em estoque"
        value="458"
        icon={Boxes}
        description="Unidades disponíveis"
        />

        <StatCard
        title="Vendas"
        value="82"
        icon={ShoppingCart}
        description="Vendas realizadas"
        />

        <StatCard
        title="Estoque baixo"
        value="4"
        icon={AlertTriangle}
        description="Reabastecer"
        />

      </section>
      <section>
        <Table
        columns={columns}
        data={products}
        emptyMessage="Nada!"
        />
      </section>

    </div>
  )
}

export default Dashboard