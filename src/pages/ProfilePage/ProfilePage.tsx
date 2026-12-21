import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs.tsx'
import { PersonalInfoForm } from '../../components/PersonalInfoForm/PersonalInfoForm.tsx'
import { PersonalDiscount } from '../../components/PersonalDiscount/PersonalDiscount.tsx'
import styles from './ProfilePage.module.scss'
import { useUserProvider } from '../../context/UserContext/useUserProvider.ts'

const items = [{ to: '/', label: 'Home' }, { label: 'Personal profile' }]

export const ProfilePage = () => {
  const { user, isLoading, error } = useUserProvider()

  return (
    <div className={`container ${styles.page}`}>
      <Breadcrumbs items={items} />
      <h1>MY ACCOUNT</h1>
      {isLoading && <p className={styles.message}>Loading...</p>}
      {!isLoading && error && (
        <p className={styles.message}>
          Unable to load your profile. Please try again.
        </p>
      )}
      {!isLoading && !error && !user && (
        <p className={styles.message}>You need to sign in to your account.</p>
      )}
      {!isLoading && !error && user && (
        <>
          <p className={styles.greeting}>{`Welcome back ${user.firstName}!`}</p>
          <div className={styles.content}>
            <PersonalInfoForm user={user} />
            <PersonalDiscount discountPercent={user.discountPercent} />
          </div>
        </>
      )}
    </div>
  )
}
