import { FC, SetStateAction, Dispatch } from 'react'
import styles from '../Carousel.module.scss'
import { TypeItem } from '@/store/cart/cart.types'
import { IProduct } from '@/types/product.interface'
import cn from 'clsx'

const TYPES:TypeItem[] = ['SMALL', 'MEDIUM', 'BIG']

interface ICarouselVariations{
    selectedType: TypeItem
    setSelectedType: Dispatch<SetStateAction<TypeItem>>
}

const CarouselVariations: FC<ICarouselVariations> = ({selectedType,setSelectedType}) => {
    return <div className={styles.variations}>
        {TYPES.map(type => <button key = {type} className={cn({
            [styles.active]:selectedType === type
        })} onClick={() => setSelectedType(type)}>{type}</button>)}
    </div>
}

export default CarouselVariations