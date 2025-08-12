import styles from './spinner.module.css';

interface ISpinnerProps {
    customClass?: string;
}

const Spinner = ({ customClass = '' }: ISpinnerProps) => {
    return (
        <div className={`${styles.container} ${customClass}`} />
    )
}

export default Spinner;
