export enum EnumSorting {
    UP_PRICE = 'UP_PRICE',
    DOWN_PRICE = 'DOWN_PRICE',
    NEWEST = 'NEWEST',
    OLDEST = 'OLDEST'
}

export interface ISortingItem{
    label: 'Цена по возрастанию' | 'Цена по убыванию' | 'Сначала новое'  | 'Сначала старое' 
    value: EnumSorting
}