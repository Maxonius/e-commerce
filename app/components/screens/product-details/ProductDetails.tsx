import { FC } from 'react'
import Layout from '@/layout/Layout'
import Heading from '@/ui/heading/Heading'
import { IProductDetails } from '../../../../pages/product/[slug]'
import Breadcrumbs from './product-breadcrumbs/Breadcrumbs'
import ProductNavigation from './product-navigation/ProductNavigation'
import ProductCard from './product-card/ProductCard'

const ProductDetails: FC<IProductDetails> = ({ product }) => {

	return (
		<Layout title={product.name}
			description={product.description}>
			<Heading className='text-center'>
				{product.name}
			</Heading>
			<div>
				<Breadcrumbs product={product} />
				<ProductNavigation productId={product.id}/>
			</div>

			<ProductCard/>
		</Layout>
	)
}

export default ProductDetails
