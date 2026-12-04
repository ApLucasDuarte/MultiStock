import './PageHeader.css'

function PageHeader({title, description, children}){
    return(
        <header className="page-header">
            <div className="page-header-info">
                <h1>{title}</h1>
                <p>{description}</p>
            </div>
            <div className="page-header*actions">
                {children}
            </div>
        </header>
    )
}

export default PageHeader;