import styles from './PersonalInfoForm.module.scss'
import type { User } from '../../types/User.ts'

type PersonalInfoFormProps = {
  user: User
}

export const PersonalInfoForm = (props: PersonalInfoFormProps) => {
  const { user } = props

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>PERSONAL INFORMATION</h2>
      <p className={styles.description}>Keep your details up to date.</p>
      <form className={styles.form}>
        <div className={styles.itemForm}>
          <label className={styles.descriptionForm} htmlFor="firstName">
            First name
          </label>
          <input
            className={styles.input}
            id="firstName"
            name="firstName"
            type="text"
            autoComplete="given-name"
            defaultValue={user.firstName}
          />
        </div>
        <div className={styles.itemForm}>
          <label className={styles.descriptionForm} htmlFor="lastName">
            Last name
          </label>
          <input
            className={styles.input}
            id="lastName"
            name="lastName"
            type="text"
            autoComplete="family-name"
            defaultValue={user.lastName}
          />
        </div>
        <div className={styles.itemForm}>
          <label className={styles.descriptionForm} htmlFor="email">
            Email address
          </label>
          <input
            className={styles.input}
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={user.email}
          />
        </div>
        <div className={styles.itemForm}>
          <label className={styles.descriptionForm} htmlFor="phone">
            Phone number
          </label>
          <input
            className={styles.input}
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            defaultValue={user.phone}
          />
        </div>
        <button className={`button ${styles.buttonForm}`} type="submit">
          Save changes
        </button>
      </form>

      <div className={styles.actions}>
        <p>Account settings</p>
        <div className={styles.buttonsControls}>
          <button className={styles.buttonAction} type="button">
            Change password
          </button>
          <button className={styles.buttonAction} type="button">
            Log out
          </button>
        </div>
      </div>
    </div>
  )
}
