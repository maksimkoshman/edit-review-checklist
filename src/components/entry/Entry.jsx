import styles from './Entry.module.css'

const Entry = ({ value, onChange, onSubmit }) => {
  return (
    <form className={styles.Entry} onSubmit={onSubmit}>
      <input
        className={styles.EntryInput}
        type="text"
        aria-label="Что нужно проверить?"
        placeholder="Что нужно проверить?"
        value={value}
        onChange={onChange}
      />
      <button className={styles.AddButton} type="submit">
        Добавить
      </button>
    </form>
  )
}

export default Entry
