import Circle from '../Circle/Circle.tsx';
import styles from './skeleton.module.css';

const SKELETON_COUNT = 5

interface ISkeletonProps {
    count?: number;
}

const Skeleton = ({ count = SKELETON_COUNT }: ISkeletonProps) => {
    return (
        Array(count).fill(null).map((_, i) => (
            <Circle key={i}>
                <span className={styles.skeleton}/>
            </Circle>
        ))
    )
}

export default Skeleton;
