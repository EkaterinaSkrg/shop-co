import styles from './Newsletter.module.scss'
import { useSubscription } from '../../hooks/useSubscription.ts'

export const Newsletter = () => {
  const { handleSubmit, status } = useSubscription()

  return (
    <section className="container">
      <div className={styles.section}>
        <h2 className={styles.title}>
          STAY UP TO DATE ABOUT OUR LATEST OFFERS
        </h2>
        <form className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.label} htmlFor="subscription-email">
            Электронная почта
          </label>
          <input
            className={styles.inputForm}
            id="subscription-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email address"
            required
            readOnly={status === 'loading' || status === 'success'}
          />

          <button
            className={styles.buttonForm}
            type="submit"
            disabled={status !== 'idle' && status !== 'error'}
          >
            {status === 'loading' && <span>Sending data...</span>}
            {status === 'idle' && <span>Subscribe to Newsletter</span>}
            {status === 'success' && <span>Subscription activated</span>}
            {status === 'error' && <span>Try again</span>}
          </button>
          {status === 'success' && (
            <p className={styles.message} role="status">
              A trial subscription has been set up. Emails are not being sent.
            </p>
          )}
          {status === 'error' && (
            <p className={styles.message} role="status">
              An error occurred. Please try again.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
