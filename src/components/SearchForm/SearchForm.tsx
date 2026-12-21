import styles from './SearchForm.module.scss'

type SearchFormProps = {
  className?: string
}

export const SearchForm = (props: SearchFormProps) => {
  const { className = '' } = props

  return (
    <form className={`${styles.searchForm} ${className}`}>
      <input
        className={styles.searchInput}
        type="search"
        name="search"
        placeholder="Search for products..."
        aria-label="Find products"
      />
    </form>
  )
}
