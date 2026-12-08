import { LayoutDashboard, Package, Store, ArrowLeftRight, CircleHelp, Menu, X } from "lucide-react"
import { NavLink } from "react-router-dom"
import './Navbar.css'
import { useState } from "react"

const menuItems =[
    {title: 'Dashboroad', path: '/', icon: LayoutDashboard, end: true},
    {title: 'Produtos', path: '/products', icon: Package},
    {title: 'Canais de Vendas', path: '/channels', icon: Store},
    {title: 'Movimentações', path: '/movements', icon: ArrowLeftRight},
]


function Navbar(){
    const [isOpen, setIsOpen] = useState(false)
    
        function closeMenu(){
        setIsOpen(false)
    }
    return (
    <>
      {/* Barra superior para telas menores */}
      <header className="mobile-navbar">
        <div className="mobile-navbar-brand">
          <div className="navbar-logo">
            <Package size={23} />
          </div>

          <h2>MultiStock</h2>
        </div>

        <button
          className="mobile-menu-button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isOpen}
          aria-controls="main-navigation"
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </header>

      {/* Fundo escurecido ao abrir o menu */}
      {isOpen && (
        <button
          className="navbar-overlay"
          onClick={closeMenu}
          aria-label="Fechar menu"
        />
      )}

      {/* Sidebar */}
      <aside
        id="main-navigation"
        className={`navbar ${isOpen ? 'navbar-open' : ''}`}
      >
        <div className="navbar-brand">
          <div className="navbar-logo">
            <Package size={25} />
          </div>

          <div>
            <h2>MultiStock</h2>
            <span>GESTÃO INTELIGENTE</span>
          </div>
        </div>

        <nav className="navbar-menu" aria-label="Menu principal">
          <span className="navbar-section-title">
            MENU PRINCIPAL
          </span>

          {menuItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive
                    ? 'navbar-link active'
                    : 'navbar-link'
                }
              >
                <Icon size={20} />
                <span>{item.title}</span>
              </NavLink>
            )
          })}
        </nav>

        {/* <div className="navbar-footer">
          <CircleHelp size={20} />
          <span>Ajuda</span>
        </div> */}
      </aside>
    </>
  )
}

export default Navbar