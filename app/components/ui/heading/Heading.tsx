import { FC, PropsWithChildren } from 'react'
import cn from 'clsx'

const Heading: FC<PropsWithChildren<{className: string}>> = ({
    children,
    className 
}) => {
	return (
    <h1 className={cn('font-black text-blue text-6xl w-1/2 ml-auto', className)}>{children}
    </h1>
    )
}

export default Heading
