import './StatusBadge.css'

function StatusBadge({quantity, minStock}){
    let variant;
    let label;

    if(quantity === 0){
        label = 'Sem estoque'
        variant = 'danger'
    } else if (quantity <= minStock){
        label = 'Estoque baixo'
        variant = 'warning'
    } else {
        label = 'Normal'
        variant = 'success'
    }

    return(
        <span className={`status-badge status-badge-${variant}`}>
            {label}
        </span>
    )
}

export default StatusBadge;