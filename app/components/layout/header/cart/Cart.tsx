import { FC, useRef, useState } from 'react'

import styles from './Cart.module.scss'
import CartItem from './cart-item/CartItem'
import { Button, Drawer, DrawerBody, DrawerCloseButton, DrawerContent, DrawerFooter, DrawerHeader, DrawerOverlay } from '@chakra-ui/react'
import { formatToCurrency } from '@/utils/format-to-currency'
import { useCart } from '@/hooks/useCart'

const Cart: FC = () => {
    const [isOpen, setIsOpen] = useState(false)
    const btnRef = useRef<HTMLButtonElement>(null)

    const{cart, total} = useCart()

    return <div className={styles['wrapper-cart']}>

        <button className={styles.heading} onClick = {() => setIsOpen(!isOpen)} ref={btnRef}>
            <span className={styles.badge}>{cart.length}</span>
            <span className={styles.text}>КОРЗИНА</span>
        </button>

        <Drawer
        isOpen={isOpen}
        placement='right'
        onClose={()=>setIsOpen(false)}
        finalFocusRef={btnRef}
        >
            <DrawerOverlay />
            <DrawerContent>
                <DrawerCloseButton/>
                <DrawerHeader>Корзина</DrawerHeader>
                <DrawerBody>
                    <div className={styles.cart}>
                        {cart.length ? cart.map(item=>(
                            <CartItem item={item} key={item.id} />
                        )) : <div>Здесь ничего нет</div>}
                    </div>  
                </DrawerBody>

                <DrawerFooter 
                justifyContent={'space-between'}
                borderTopColor={'light-gray'}
                borderTopWidth={1}
                >
                    <div className={styles.footer}>
                        <div>Итого:</div>
                        <div>{formatToCurrency(total)}</div>
                    </div>
                    <Button colorScheme='blue'>Заказать</Button>
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    </div>
}

export default Cart