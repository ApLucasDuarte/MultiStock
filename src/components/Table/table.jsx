import './Table.css'

export default function Table({columns, data, emptyMessage ="Nenhum item encontrado", onRowClick}){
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
                    <tr key={item.id} onClick={() => onRowClick?.(item)}>
                        {columns.map((column) => (
                            <td key={`${item.id}-${column.key}`}>
                                {column.render
                                    ? column.render(item)
                                    : item[column.key]
                                }
                            </td>
                        ))}
                    </tr>
                )))}
            </tbody>
        </table>
    </div>
)}