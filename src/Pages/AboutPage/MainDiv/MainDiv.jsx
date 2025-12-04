import FirstBlock from '../../HomePage/MainBlocks/FirstBlock/FirstBlock'
import Mail from './Mail/Mail'
import styles from './MainDiv.module.css'
import Photo from './Photo/Photo'

function MainDiv() {

  return (
    <>
      <div className={styles.MainDiv}>
            <FirstBlock/>
            <Photo/>
            <Mail/> 
      </div>

    </>
  )
}

export default MainDiv