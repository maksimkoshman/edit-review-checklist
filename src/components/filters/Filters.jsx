import styles from './Filters.module.css'

const Filters = ({ filter, setFilter }) => {
  const handleClick = (evt) => {
    evt.preventDefault()

    setFilter(evt.currentTarget.dataset.filter)
  }

  return (
    <div className={styles.Filters} role="group" aria-label="Фильтр пунктов">
      <button
        type="button"
        data-filter="all"
        aria-pressed={filter === 'all'}
        onClick={handleClick}
      >
        Все
      </button>
      <button
        type="button"
        data-filter="pending"
        aria-pressed={filter === 'pending'}
        onClick={handleClick}
      >
        К проверке
      </button>
    </div>
  )
}

export default Filters
