import styles from './Photo.module.css'

function Photo() {

    return (
        <>
            <div className={styles.Photo}>
                <p className={styles.Otchet}>фото-отчёт</p>
                <h1 className={styles.Delim}>Делимся впечатлениями</h1>
                <div className={styles.Kart}>
                    <div className={styles.Ryd}>
                        <img src="/image/Shar.webp" alt="Шары воздушные люди смотрят" />
                        <img src="/image/Stol.webp" alt="Стол с камерой и прочими вещами" />
                        <img src="/image/Dubai.webp" alt="Фото Дубая" />
                    </div>
                    <div className={styles.Ryd}>
                        <img src="/image/Bich.webp" alt="Пляж на Бали" />
                        <img src="/image/Redik.webp" alt="Красный каньён" />
                        <img src="/image/Book.webp" alt="Книга на столе и предметы" />
                    </div>
                </div>
                <button className={styles.Fem}>Наш pinterest</button>
            </div>
        </>
    )
}

export default Photo