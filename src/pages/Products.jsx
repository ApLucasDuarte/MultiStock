import { useState, useEffect } from "react"
import PageHeader from "../components/PageHeader/PageHeader"
import SearchBar from "../components/SearchBar/SearchBar"
import { getProducts } from "../services/productService"
import Table from '../components/Table/table'

function Products() {
  const[search, setSearch] = useState('')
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

  const columns = [
  { key: 'name', label: 'Produto' },
  { key: 'category', label: 'Categoria' },
  { key: 'salePrice', label: 'Preço de venda' },
  { key: 'quantity', label: 'Estoque' },
  { key: 'status', label: 'Situação' },
  ]

  return (
    <div>
      <PageHeader
      title="Protutos"
      description="Gerencie seu catálogo de produtos"
      />
      <SearchBar
      placeholder="Buscar produtos..."
      value={search}
      onChange={setSearch}
      />

      <section className="dashboard-section">
        <h2>Produtos cadastrados</h2>
        <Table
        columns={columns}
        data={products}
        emptyMessage="Sem produtos cadastrados!"
        />
      </section>

    </div>

    
  )
}

export default Products