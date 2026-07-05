import { FC, useState } from 'react'
import styles from './Search.module.scss'
import { Input, InputGroup, InputLeftElement } from '@chakra-ui/react'
import dynamic from 'next/dynamic'

const SearchIcon = dynamic(
  () => import('@chakra-ui/icons').then(mod => mod.SearchIcon),
  { ssr: false }
)

const Search: FC = () => {
    const [searchTerm, setSearchTerm] = useState('')

    return (
        <div className={styles.search}>
            <InputGroup>
                <InputLeftElement
                pointerEvents = 'none'
                children = {<SearchIcon color='gray.300' />}
                />

                <Input 
                    variant='flushed' 
                    type='search'
                    onChange={(e) => setSearchTerm(e.target.value)}
                    value={searchTerm}
                    placeholder='Поиск'
                />


            </InputGroup>
        </div>
    )
}

export default Search