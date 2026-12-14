import ChecklistItem from '../checklist-item/ChecklistItem'
import styles from './ChecklistItems.module.css'

const ChecklistItems = ({ items, setItems }) => {
  return (
    <ul className={styles.ChecklistItems}>
      {items.map((item) => (
        <li key={item.id}>
          <ChecklistItem
            id={item.id}
            isChecked={item.isChecked}
            items={items}
            setItems={setItems}
          >
            {item.text}
          </ChecklistItem>
        </li>
      ))}
    </ul>
  )
}

export default ChecklistItems
