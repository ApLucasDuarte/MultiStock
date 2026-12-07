import { AlertTriangle, Boxes, Package, ShoppingCart } from "lucide-react"
import PageHeader from "../components/PageHeader/PageHeader"
import StatCard from "../components/StatCard/StatCard"
import './Dashboard.css'
import StatusBadge from "../components/StatusBadge/StatusBadge"
import FeedbackAlert from "../components/FeedbackAlert/FeedbackAlert"

function Dashboard() {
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
        value=" 21"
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

    </div>
  )
}

export default Dashboard