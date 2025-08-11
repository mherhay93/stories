import type { PropsWithChildren } from 'react';
import styles from './circle.module.css';

interface ICircleProps {
    isActive?: boolean;
}

const Circle = ({ children, isActive }: ICircleProps & PropsWithChildren) => {
    return (
        <div style={{ outlineColor: isActive ? 'red' : 'rgba(143, 143, 143, 0.4)' }} className={styles.container}>
            {children}
        </div>
    )
}

export default Circle;
