import { Search } from 'lucide-react';
import './SearchBar.css'

function SearchBar ({placeholder ='Buscar ...', value, onChange}){
    return(
        <div className='search-bar'>
            <Search size={20} />
            <input
            type="text"
            placeholder={placeholder}
            value={value}
            onChange={(event)=>onChange(event.target.value)}
            />

        </div>

    )
}

export default SearchBar;