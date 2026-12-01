import { LayoutDashboard, Package, Store, ArrowLeftRight, CircleHelp } from "lucide-react"
import { NavLink } from "react-router-dom"
import './Navbar.css'
import { useState } from "react"

const menuItems =[
    {title: 'Dashboroad', path: '/', icon: LayoutDashboard, end: true},
    {title: 'Produtos', path: '/products', icon: Package},
    {title: 'Canais de Vendas', path: '/channels', icon: Store},
    {title: 'Movimentações', path: '/movements', icon: ArrowLeftRight},
]
//

function Navbar(){

    return(
    <>
        <aside className="navbar">
            <div className="navbar-brand">
                <div className="navbar-logo">
                    <Package size="25"/>
                </div>
                <div>
                    <h2>MultiStock</h2>
                    <span>GESTÃO INTELIGENTE</span>
                </div>
            </div>
            <nav className ="navbar-menu" aria-label="Menu principal">
                <span className="navbar-section-title">
                    MENU PRINCIPAL
                </span>

                {menuItems.map((item) => {
                    const Icon = item.icon
                    return(
                        <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.end}
                        className={({ isActive}) =>
                            isActive ? 'navbar-link active' : 'navbar-link'
                        }
                        >
                            <Icon size = {20}/>
                            <span>{item.title}</span>
                        </NavLink>
                    )
                }
                )}

            </nav>
                <div className="navbar-footer">
                <CircleHelp size={20}/>
                <span> Ajuda</span>
                </div>
        </aside>
    </>
    );
}

export default Navbar;