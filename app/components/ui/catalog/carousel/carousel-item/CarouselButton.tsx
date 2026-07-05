import { COLORS } from '@/config/color.config'
import { useActions } from '@/hooks/useActions'
import { useCart } from '@/hooks/useCart'
import { TypeItem } from '@/store/cart/cart.types'
import { IProduct } from '@/types/product.interface'
import { Button } from '@chakra-ui/react'
import { FC } from 'react'

interface ICarouselButton{
	product: IProduct
	selectedType: TypeItem
}

const CarouselButton: FC<ICarouselButton> = ({ product, selectedType }) => {
	const { addToCart, removeFromCart } = useActions()
	const {cart} = useCart()

	const currentElement = cart.find(cartItem => cartItem.product.id === product.id &&
		cartItem.size === selectedType)
	

	return (
		<div className='text-center'>
			{/* Variations */}
			<Button
				onClick={() =>
					currentElement ? removeFromCart({id: currentElement.id}) :
					addToCart({
						product,
						quantity: 1,
						size: selectedType
					})
				}
				color={COLORS.blue}
				className='tracking-widest w-full'
				marginTop={5}
				borderRadius={20}
				fontWeight={500}
				textTransform='uppercase'
				fontSize={12}
			>
				{currentElement ? 'Удалить из корзины' : 'Добавить в корзину'}
			</Button>
		</div>
	)
}

export default CarouselButton
