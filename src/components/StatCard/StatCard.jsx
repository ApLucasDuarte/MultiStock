import './StatCard.css'

function StatCard ({title, value, icon:Icon, description}){
    return(
        <div className="stat-card">
            <div className="stat-card-header">
                <span>{title}</span>
                <div className="stat-card-icon">
                    <Icon size ={20}/>
                </div>
            </div>
            <strong className="stat-card-value">{value}</strong>
            <p className="stat-card-description">{description}</p>

        </div>
    )

}

export default StatCard;