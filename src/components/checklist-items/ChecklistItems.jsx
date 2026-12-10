import ChecklistItem from '../checklist-item/ChecklistItem'
import styles from './ChecklistItems.module.css'

const ChecklistItems = () => {
  return (
    <ul className={styles.ChecklistItems}>
      <li>
        <ChecklistItem isChecked>
          При выборе СБП рассрочка скрывается
        </ChecklistItem>
      </li>
      <li>
        <ChecklistItem>
          При переключении на СБП выбор рассрочки сбрасывается
        </ChecklistItem>
      </li>
      <li>
        <ChecklistItem>
          При возврате к оплате картой рассрочка снова доступна
        </ChecklistItem>
      </li>
    </ul>
  )
}

export default ChecklistItems
