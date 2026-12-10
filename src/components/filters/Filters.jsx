import styles from './Filters.module.css'

const Filters = () => {
  return (
    <div className={styles.Filters} role="group" aria-label="Фильтр пунктов">
      <button type="button" data-filter="all" aria-pressed="true">
        Все
      </button>
      <button type="button" data-filter="pending" aria-pressed="false">
        К проверке
      </button>
    </div>
  )
}

export default Filters
