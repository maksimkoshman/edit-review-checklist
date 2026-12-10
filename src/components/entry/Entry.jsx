import styles from './Entry.module.css'

const Entry = () => {
  return (
    <div className={styles.Entry}>
      <input
        className={styles.EntryInput}
        type="text"
        aria-label="Что нужно проверить?"
        placeholder="Что нужно проверить?"
      />
      <button className={styles.AddButton} type="button" disabled>
        Добавить
      </button>
    </div>
  )
}

export default Entry
