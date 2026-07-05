import { Button, Menu, MenuButton, MenuItem, MenuList } from '@chakra-ui/react'
import { FC, SetStateAction, Dispatch } from 'react'
import { sortingData } from './sorting.data'
import { EnumSorting } from './sorting.interface'

interface ISorting {
	sortType: EnumSorting
	setSortType: Dispatch<SetStateAction<EnumSorting>>
}

const Sorting: FC<ISorting> = ({ sortType, setSortType }) => {
	return (
		<Menu>
			<MenuButton as={Button}>
				{sortingData.find(sort => sort.value === sortType)?.label}
			</MenuButton>
			<MenuList>
				{sortingData.map(sort => (
					<MenuItem key={sort.value} onClick={() => setSortType(sort.value)}>{sort.label}</MenuItem>
				))}
			</MenuList>
		</Menu>
	)
}

export default Sorting
