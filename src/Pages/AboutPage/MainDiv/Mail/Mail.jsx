import styles from './Mail.module.css'

function Mail() {

    return (
        <>
            <div className={styles.Mail}>
                <div className={styles.Bel}>
                    <div className={styles.Text}>
                        <p className={styles.Actyal}>актуально</p>
                        <h1 className={styles.Poluch}>Получайте полезные рассылки о путешествиях</h1>
                    </div>
                    <div className={styles.Form}>
                        <p className={styles.Vvedi}>Введите e-mail адрес</p>
                        <div className={styles.Durka}>
                            <div className={styles.Name}>name@domain.com</div>
                            <button className={styles.Podpis}>Подписаться на новости</button>
                        </div>
                        <p className={styles.Avto}>подписываясь на новости, вы автоматически соглашаетесь с <u> условиями обработки персональных данных и правилами рекламных рассылок</u></p>
                    </div>
                </div>

            </div>

        </>
    )
}

export default Mail