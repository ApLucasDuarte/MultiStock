import PageHeader from "../components/PageHeader/PageHeader"
import StatCard from "../components/StatCard/StatCard"
import './Dashboard/Dashboard.css'
import { Store } from "lucide-react"
import {getChannels} from "../services/channelService"
import { useState, useEffect } from "react"
import { getProducts } from "../services/productService"
import Table from '../components/Table/Table'

function Channels() {
  
  const [channels, setChannels] = useState([]);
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
    {key:'name', label:'Canais'},
    {key:'productCount', label: 'Quantidade de Produtos'},
  ]
 
  function countProductsByChannel(channelId) {
  return products.filter((product) => product.channels?.some((channel) => channel.channelId === channelId)).length
  }

  const channelRows = channels.map((channel) => ({
    ...channel,
   productCount: countProductsByChannel(channel.id),
  }))

  return (
    <div>
      <PageHeader
      title ="Canais de venda"
      description="Seus canais de venda"
      ></PageHeader>
     
      <section className="dashboard-cards">
        <StatCard
        title="Total de canais"
        value= {channels.length}
        icon={Store}
        description="Canais cadastrados"
        />
      </section>

      <section className="dashboard-section">
        <h2>Produtos por Canal</h2>
        <Table
        columns={columns}
        data={channelRows}
        emptyMessage="Nenhum canal cadastrado!"
        />
      </section>

    </div>
  )
}

export default Channels