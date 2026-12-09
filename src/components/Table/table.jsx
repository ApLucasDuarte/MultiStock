import './table.css'

export default function Table({columns, data, emptyMessage ="Nenhum item encontrado"}){
    return(
    <div className='table-container'>
        <table>
            <thead>
                <tr>
                    {columns.map((column) => (
                        <th key={column.key}>
                                {column.label}
                        </th>
                    )
                )}
                </tr>
            </thead>

            <tbody>
                {data.length === 0 ? (
                    <tr>
                        <td className='empty-message' colSpan={columns.length}>
                            {emptyMessage}
                        </td>
                    </tr>
                ):(
                 data.map((item) => (
                    <tr key={item.id}>
                        {columns.map((column) => (
                            <td key={`${item.id}-${column.key}`}>
                                {item[column.key]}
                            </td>
                        ))}
                    </tr>
                )))}
            </tbody>
        </table>
    </div>
)}