import { PackageX } from "lucide-react";
import { useNavigate } from "react-router-dom";
import './NotFound.css';

function NotFound() {
const navigate = useNavigate();

  return (
    <main className="not-found-page">
      <div className="not-found-content">
        <PackageX
          className="not-found-icon"
          size={72}
          strokeWidth={1.5}
        />
        <span className="not-found-icon"> 404 </span>
        <h1>Ops! Está página não foi encontrada. </h1>
        <p>Parece que está página não existe.</p>
        <button
        className="not-found-button"
        onClick={() => navigate('/')}
        >
          Voltar ao Dashboard
        </button>
      </div>
    </main>
  )
}

export default NotFound