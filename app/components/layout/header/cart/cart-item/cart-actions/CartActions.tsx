import { Button, HStack, Input, useNumberInput } from '@chakra-ui/react'
import { FC } from 'react'
import dynamic from 'next/dynamic'
import { ICartItem } from '@/types/cart-item.interface'
import { useActions } from '@/hooks/useActions'
import { useCart } from '@/hooks/useCart'

const AddIcon = dynamic(
  () => import('@chakra-ui/icons').then(mod => mod.AddIcon),
  { ssr: false }
)

const MinusIcon = dynamic(
  () => import('@chakra-ui/icons').then(mod => mod.MinusIcon),
  { ssr: false }
)

const CartActions: FC<{item: ICartItem}> = ({item}) => {
    const { getInputProps, getIncrementButtonProps, getDecrementButtonProps } =
    useNumberInput({
        step: 1,
        defaultValue: 1,
        min: 1,
    })

    const inc = getIncrementButtonProps()
    const dec = getDecrementButtonProps()
    const input = getInputProps()

    const {removeFromCart, changeQuantity} = useActions()

    const{cart} = useCart()
    const quantity = cart.find(CartItem => CartItem.id === item.id)?.quantity

    return <div className='mt-3'>
        <HStack>
            <Button {...dec} 
                size = 'sm' 
                rounded='full'
                onClick={() => changeQuantity({id: item.id, type: 'minus'})}
                disabled = {quantity === 1}
            >
            <MinusIcon/>
            </Button>
            <Input {...input} 
                cursor={'default'}
                readOnly
                value={quantity}
            />
            <Button {...inc}
                size = 'sm' 
                rounded='full'
                onClick={() => changeQuantity({id: item.id, type: 'plus'})}
            >
            <AddIcon/>
            </Button>
        </HStack>

        <Button 
            variant='ghost' 
            color='red.400' 
            marginTop={3} 
            size = 'sm' 
            rounded='full'
            onClick ={() =>
                removeFromCart({id: item.id})
            }
        >
            Удалить
        </Button>
    </div>
}

export default CartActions