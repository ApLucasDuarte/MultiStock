import { Boxes, Package } from "lucide-react"
import PageHeader from "../components/PageHeader/PageHeader"
import StatCard from "../components/StatCard/StatCard"
import './Dashboard.css'
import StatusBadge from "../components/StatusBadge/StatusBadge"
import FeedbackAlert from "../components/FeedbackAlert/FeedbackAlert"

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


      <div className="dashboard-alerts">
        <FeedbackAlert
          type="success"
          title="Produto cadastrado!"
          message="O produto foi adicionado ao catálogo."
        />

        <FeedbackAlert
          type="error"
          title="Erro ao salvar"
          message="Não foi possível concluir o cadastro."
        />

        <FeedbackAlert
          type="warning"
          title="Estoque baixo"
          message="Um produto atingiu seu limite mínimo."
        />

        <FeedbackAlert
          type="info"
          title="Nenhum produto encontrado"
          message="Tente pesquisar utilizando outro nome."
        />
      </div>

    </div>
  )
}

export default Dashboard