import { FC } from 'react'
import { ICarouselNavigation } from '../carousel.interface'
import dynamic from 'next/dynamic'
import Image from 'next/image'

import styles from './CarouselNavigation.module.scss'
import { useActions } from '@/hooks/useActions'
import { useCarousel } from '../useCarousel'
import { products } from '@/data/product.data'

const ChevronLeftIcon = dynamic(
	() => import('@chakra-ui/icons').then(mod => mod.ChevronLeftIcon),
	{ ssr: false }
)

const ChevronRightIcon = dynamic(
	() => import('@chakra-ui/icons').then(mod => mod.ChevronRightIcon),
	{ ssr: false }
)

const CarouselNavigation: FC<ICarouselNavigation> = ({
	product,
	isActive
}) => {

	const {prevSlide, nextSlide} = useActions()
	const {selectedItemIndex} = useCarousel()

	return (
		<div className={styles.navigation}>
			{isActive && (
				<div className={styles.arrows}>
					<button className={styles.arrow} onClick={() => prevSlide()}>
						<ChevronLeftIcon fontSize={46} />
					</button>
					<button className={styles.arrow} onClick={() => nextSlide({carouselLenght: products.length})}>
						<ChevronRightIcon fontSize={46} />
					</button>
				</div>
			)}
			<Image
				className={styles.image}
				alt={product.name}
				src={product.images[0]}
				width={200}
				height={200}
				draggable={false}
			/>
		</div>
	)
}

export default CarouselNavigation
