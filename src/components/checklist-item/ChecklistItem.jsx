import styles from './ChecklistItem.module.css'

const ChecklistItem = ({ isChecked = false, children }) => {
  return (
    <label className={styles.ChecklistItem}>
      <input type="checkbox" checked={isChecked} disabled />
      <span>{children}</span>
    </label>
  )
}

export default ChecklistItem
