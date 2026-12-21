import versace from '../../assets/images/brands/versace.svg'
import zara from '../../assets/images/brands/zara.svg'
import gucci from '../../assets/images/brands/gucci.svg'
import prada from '../../assets/images/brands/prada.svg'
import calvinKlein from '../../assets/images/brands/calvinKlein.svg'
import styles from './Brands.module.scss'

export const Brands = () => {
  const brands = [
    { name: 'Versace', src: versace },
    { name: 'Zara', src: zara },
    { name: 'Gucci', src: gucci },
    { name: 'Prada', src: prada },
    { name: 'Calvin Klein', src: calvinKlein },
  ]

  return (
    <div className={styles.brands}>
      <ul className={`container ${styles.list}`}>
        {brands.map((el, index) => (
          <li className={styles.item} key={index}>
            <img className={styles.logo} alt={el.name} src={el.src} />
          </li>
        ))}
      </ul>
    </div>
  )
}
