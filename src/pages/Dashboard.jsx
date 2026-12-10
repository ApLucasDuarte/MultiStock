import { AlertTriangle, Boxes, Package, ShoppingCart } from "lucide-react"
import PageHeader from "../components/PageHeader/PageHeader"
import StatCard from "../components/StatCard/StatCard"
import './Dashboard.css'
import StatusBadge from "../components/StatusBadge/StatusBadge"
import FeedbackAlert from "../components/FeedbackAlert/FeedbackAlert"
import { useEffect, useState } from "react"
import { getProducts } from "../services/productService"
import {getSales} from "../services/saleService"
import Table from '../components/Table/table'

function Dashboard() {
  const [products, setProducts] = useState([]);
  const[sales,setSales] = useState([]);
  const totalStock = products.reduce((total, item) => total+item.quantity, 0);
  const lowStock = products.filter((item) => 
    {
     return item.quantity <= item.minStock && item.quantity > 0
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
      <section>
        <Table
        columns={columns}
        data={lowStock}
        emptyMessage="Nada!"
        />
      </section>
    </div>
  )
}

export default Dashboard