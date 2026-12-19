import { useState, useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import PageHeader from "../components/PageHeader/PageHeader"
import SearchBar from "../components/SearchBar/SearchBar"
import { getProducts } from "../services/productService"
import Table from '../components/Table/Table'
import StatusBadge from "../components/StatusBadge/StatusBadge"
import FeedbackAlert from "../components/FeedbackAlert/FeedbackAlert"

function Products() {
  const[search, setSearch] = useState('')
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const [error, setError]= useState(false);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  )

  useEffect (() => {
    async function loadProducts(){
      try{
        const data = await getProducts()
        setProducts(data)
        //throw new Error('Erro de teste')
      } catch(error){
        console.error('Erro ao carregar produtos: ', error)
        setError(true)
      } finally {
        setLoading(false)
      }
    }
    loadProducts()
   },[])

  const columns = [
  { key: 'name', label: 'Produto' },
  { key: 'category', label: 'Categoria' },
  { key: 'salePrice', label: 'Preço de venda', render: (product) => 
    `R$ ${(product.salePrice).toFixed(2)}`},
  { key: 'quantity', label: 'Estoque' },
  { key: 'status', label: 'Situação', render:(product) => (
    <StatusBadge 
      quantity={product.quantity}
      minStock={product.minStock}
    />
  ) },
  ]

  return (
    <div >
      <PageHeader
      title="Produtos"
      description="Gerencie seu catálogo de produtos"
      />
      <SearchBar
      placeholder="Buscar produtos..."
      value={search}
      onChange={setSearch}
      />

      <section className="dashboard-section">
        <h2>Produtos cadastrados</h2>
        {loading ? (
          <p>Carregando produtos...</p>
        ) : error ? (
          <FeedbackAlert
          type = "error"
          title = "Error ao carregar produtos"
          message = "Não foi possível carregar os dados."
          />
        ) :(
        <Table
        columns={columns}
        data={filteredProducts}
        onRowClick={(product)=> 
          navigate(`/products/${product.id}`,
            {state: {from: location.pathname}}
          )}
        emptyMessage={
          search ? "Nenhum produto encontrado para essa pesquisa." :
          "Sem produtos cadastrados!"}
        />
      )}
      </section>

    </div>

    
  )
}

export default Products