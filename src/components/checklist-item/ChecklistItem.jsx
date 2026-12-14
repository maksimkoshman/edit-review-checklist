import styles from './ChecklistItem.module.css'

const ChecklistItem = ({ id, isChecked, children, setItems }) => {
  const handleChange = () => {
    setItems((prevItems) =>
      prevItems.map((item) => {
        return item.id === id ? { ...item, isChecked: !item.isChecked } : item
      }),
    )
  }

  return (
    <label className={styles.ChecklistItem}>
      <input type="checkbox" checked={isChecked} onChange={handleChange} />
      <span>{children}</span>
    </label>
  )
}

export default ChecklistItem
