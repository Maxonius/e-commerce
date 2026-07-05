import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	textDecoration
} from '@chakra-ui/react'
import Link from 'next/link'
import { FC } from 'react'
import { IProductDetails } from '../../../../../pages/product/[slug]'

const Breadcrumbs: FC<IProductDetails> = ({ product }) => {
	return (
		<Breadcrumb display='flex' marginTop={8} justifyContent='end'>
			<BreadcrumbItem>
				<BreadcrumbLink as={Link} href='/'>
					Каталог
				</BreadcrumbLink>
			</BreadcrumbItem>

			<BreadcrumbItem isCurrentPage>
				<BreadcrumbLink
					_hover={{
						textDecoration: 'none'
					}}
					cursor='default'
				>
					{product.name}
				</BreadcrumbLink>
			</BreadcrumbItem>
		</Breadcrumb>
	)
}

export default Breadcrumbs
