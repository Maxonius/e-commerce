import { ICartItem } from "@/types/cart-item.interface"

export interface ICartInitialState {
    items: ICartItem[]
}

export interface IAddToCartPayload extends Omit<ICartItem, 'id'> {}

export interface IChangeQuantityPayload extends Pick<ICartItem, 'id'> {
    type: 'minus' | 'plus'
}
export type TypeItem = 'SMALL' | 'MEDIUM' | 'BIG'

export interface IChangeSizePayload extends Pick<ICartItem, 'id'> {
    size: TypeItem
}