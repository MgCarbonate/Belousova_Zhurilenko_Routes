import Footer from '../../Components/Footer/Footer'
import Header from '../../Components/Header/Header'
import styles from './AboutPage.module.css'
import MainDiv from './MainDiv/MainDiv'

function AboutPage() {

  return (
    <>
      <div className={styles.AboutPage}>
        <Header />
        <MainDiv/>
        <Footer/>
      </div>

    </>
  )
}

export default AboutPage