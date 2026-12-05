import { useState } from "react"
import PageHeader from "../components/PageHeader/PageHeader"
import SearchBar from "../components/SearchBar/SearchBar"

function Products() {
const[search, setSearch] = useState('')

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

    </div>
  )
}

export default Products