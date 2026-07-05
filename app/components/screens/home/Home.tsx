import { FC } from 'react'
import Catalog from '@/ui/catalog/Catalog'
import Layout from '@/layout/Layout'
import { products } from '@/data/product.data'
import Heading from '@/ui/heading/Heading'

const Home: FC = () => {
	return (
		<Layout title = 'Home' description='тестовый режим'>
			<Heading className='text-right'>
				Lorem ipsum dolor sit amet consectetur adipisicing elit.
			</Heading>
			<Catalog products={products}/>
		</Layout>
	)
}

export default Home
