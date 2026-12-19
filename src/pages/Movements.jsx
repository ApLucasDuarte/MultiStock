import { useEffect, useState } from "react"
import {getMovements } from "../services/movementService"
import { getProducts } from "../services/productService" 
import PageHeader from "../components/PageHeader/PageHeader"
import './Dashboard/Dashboard.css'
import Table from '../components/Table/Table'
import SearchBar from "../components/SearchBar/SearchBar"
import FeedbackAlert from "../components/FeedbackAlert/FeedbackAlert"

function Movements() {
  const [movements, setMovements] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [error, setError]= useState(false);

  useEffect(()=>{
    async function loadData(){
      try{
        const [movementsData, productsData] = await Promise.all([
          getMovements(),
          getProducts(),
        ])
        //throw new Error('Erro de teste')
        setMovements(movementsData)
        setProducts(productsData)
      } catch (error) {
        console.error('Erro ao carregar movimentações: ', error)
        setError(true)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  
  const columns = [
    { key: 'productName', label: 'Produto' },
    { key: 'typeLabel', label: 'Tipo' },
    { key: 'quantityChange', label: 'Quantidade' },
    { key: 'dateLabel', label: 'Data' },
    { key: 'note', label: 'Observação' },
  ]
  
  const typeLabels = {
    entry: 'Entrada',
    exit: 'Saída',
    adjustment: 'Ajuste',
  }
  
  const movementRows = movements.map((movement) => {
    const product = products.find((item) => item.id === movement.productId)
    
    return {
      ...movement,
      productName: product ? product.name : 'Produto removido',
      typeLabel: typeLabels[movement.type] ?? movement.type,
      dateLabel: new Date(movement.date).toLocaleDateString('pt-BR'),
    }
  })
  
  const filteredRows = movementRows.filter((row) => {
    const matchesProduct = row.productName
    .toLowerCase()
    .includes(search.toLowerCase())

    const matchesType = typeFilter === 'all' || row.type === typeFilter

   return matchesProduct && matchesType
  })

  return (
    <div className="dashboard">
      <PageHeader
        title = "Movimentações de estoque"
        description ="Histórico de entradas, saídas e ajustes"
      />

      <section className="dashboard-cards" >
      <SearchBar
      placeholder="Buscar produtos..."
      value= {search}
      onChange={setSearch}
      />
      <select
      value={typeFilter}
      onChange={(event) => setTypeFilter(event.target.value)}
      >
      <option value="all">Todos os tipos</option>
      <option value="entry">Entrada</option>
      <option value="exit">Saída</option>
      <option value="adjustment">Ajuste</option>
      </select>
      </section>

      <section className="dashboard-section">
        {loading ? (
          <p>Carregando movimentações ...</p>
         ) : error ? (
          <FeedbackAlert
            type ="error"
            title = "Erro ao carregar movimentações"
            message ="Não foi possível carregar os dados."
          />
         ) : ( <Table
          columns={columns}
          data={filteredRows}
          emptyMessage ={movements.length === 0 
            ? "Nenhuma movimentação registrada."
          :"Nenhuma movimentação encontrada para os filtros selecionados."}
        />
        )}
      </section>
    </div>

  )
}

export default Movements