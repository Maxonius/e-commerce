import { EnumSorting, ISortingItem } from './sorting.interface'

export const sortingData: ISortingItem[] = [
	{
		label: 'Сначала новое',
		value: EnumSorting.NEWEST
	},
	{
		label: 'Сначала старое',
		value: EnumSorting.OLDEST
	},
	{
		label: 'Цена по возрастанию',
		value: EnumSorting.UP_PRICE
	},
	{
		label: 'Цена по убыванию',
		value: EnumSorting.DOWN_PRICE
	}
]
