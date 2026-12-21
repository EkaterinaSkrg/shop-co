import styles from './Footer.module.scss'
import { footerData, socialLinks, paymentMethods } from './footerData.ts'
import logo from '../../assets/images/logo.svg'

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.body}>
          <div>
            <a href="/" aria-label="SHOP.CO — главная">
              <img
                className={styles.logo}
                src={logo}
                alt="SHOP.CO"
                width={159}
                height={24}
              />
            </a>
            <p className={styles.description}>
              We have clothes that suit your style and which you’re proud to
              wear. From women to men.
            </p>
            <div className={styles.socials}>
              {socialLinks.map((link) => (
                <a key={link.name} href={link.href} aria-label={link.name}>
                  <img alt="" src={link.icon} />
                </a>
              ))}
            </div>
          </div>
          <nav className={styles.menu}>
            {footerData.map((group) => (
              <div key={group.id} className={styles.menuColumn}>
                <span className={styles.titleColumn}>{group.title}</span>
                <ul className={styles.menuList}>
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className={styles.extra}>
          <p>Shop.co © 2000-2023, All Rights Reserved</p>
          <div className={styles.paymentMethods}>
            {paymentMethods.map((method) => (
              <img
                key={method.alt}
                className={styles.paymentMethod}
                alt={method.alt}
                src={method.icon}
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
