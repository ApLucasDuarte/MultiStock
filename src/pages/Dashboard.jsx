import { Boxes, Package } from "lucide-react"
import PageHeader from "../components/PageHeader/PageHeader"
import StatCard from "../components/StatCard/StatCard"
import './Dashboard.css'
import StatusBadge from "../components/StatusBadge/StatusBadge"

function Dashboard() {
  return (
    <div>
      <PageHeader
      title="Dashboard"
      description="Veja seu Dashboard"
      >
      </PageHeader>
      
      <div className="dashboard-cards">
      <StatCard
      title ='Total de produtos'
      value = '5'
      icon = {Package}
      description ='Produtos cadastrados'
      /> 
            <StatCard
      title ='Unidades em estoque'
      value = '26'
      icon = {Boxes}
      description ='Unidades dispoíveis'
      /> 
      </div>
      <div className="dashboard-status">
        <StatusBadge label="Estoque normal" variant="success" />
        <StatusBadge label="Estoque baixo" variant="warning" />
        <StatusBadge label="Sem estoque" variant="danger" />
        <StatusBadge label="Inativo" />
      </div>
    </div>
  )
}

export default Dashboard