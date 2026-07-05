import { FC, useState } from 'react'
import cn from 'clsx'
import styles from '../Carousel.module.scss'
import CarouselButton from './CarouselButton'
import CarouselVariations from './CarouselVariations'
import { TypeItem } from '@/store/cart/cart.types'
import { ICarouselItem } from './carousel.interface'
import CarouselNavigation from './carousel-navigation/CarouselNavigation'
import { useCarousel } from './useCarousel'
import { useActions } from '@/hooks/useActions'
import { motion } from 'framer-motion'
import Link from 'next/link'

const CarouselItem: FC<ICarouselItem> = ({ product, index }) => {
	const [selectedType, setSelectedType] = useState<TypeItem>('MEDIUM')

	const { selectedItemIndex } = useCarousel()
	const { selectSlide } = useActions()

	const isActive = index === selectedItemIndex

	return (
		<motion.div
			className={cn(styles.item, {
				[styles.active]: isActive
			})}
			onClick={() => selectSlide(index)}
			aria-label='Select item'
			role='button'
			initial={{ scale: 1 }}
			animate={isActive ? { scale: 1.1 } : {}}
			transition={{ duration: 1, type: 'spring' }}
		>
			<div>
				<CarouselNavigation product={product} isActive={isActive} />
				<div className={styles.heading}>
					<div>{product.name}</div>
				</div>

				{isActive ? (
					<>
						<CarouselVariations
							selectedType={selectedType}
							setSelectedType={setSelectedType}
						/>
						<CarouselButton product={product} selectedType={selectedType} />
						<Link href={`/product/${product.slug}`} className={styles.link}>
							Подробнее
						</Link>
					</>
				) : (
					<div className={styles.description}>{product.description}</div>
				)}
			</div>
		</motion.div>
	)
}

export default CarouselItem
