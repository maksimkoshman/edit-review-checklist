import { useState } from 'react'

import './App.css'
import ChecklistItems from './components/checklist-items/ChecklistItems'
import Entry from './components/entry/Entry'
import Filters from './components/filters/Filters'
import CheckListEmpty from './components/CheckListEmpty/CheckListEmpty'

function App() {
  const [items, setItems] = useState([])
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')

  const handleChange = (evt) => {
    setText(evt.target.value)
  }

  const handleSubmit = (evt) => {
    evt.preventDefault()

    if (text.trim()) {
      setItems([
        {
          id: crypto.randomUUID(),
          text,
          isChecked: false,
        },
        ...items,
      ])
    }

    setText('')
  }

  const leftCheck = items.filter((item) => item.isChecked === false).length
  const checked = items.length - leftCheck

  const filteredItems =
    filter === 'all' ? items : items.filter((item) => item.isChecked === false)
  const checkListIsNotEmpty = filteredItems.length

  return (
    <>
      <header className="title-bar">
        <span className="clipboard" aria-hidden="true"></span>
        <h1>Чек-лист проверки правки</h1>
      </header>

      <div className="checklist-body">
        <Entry value={text} onChange={handleChange} onSubmit={handleSubmit} />

        <Filters filter={filter} setFilter={setFilter} />

        {checkListIsNotEmpty ? (
          <ChecklistItems items={filteredItems} setItems={setItems} />
        ) : (
          <CheckListEmpty />
        )}

        <footer className="checklist-status">
          <p className="checklist-count">
            Осталось проверить: <strong>{leftCheck}</strong>
          </p>
          <progress
            className="checklist-progress"
            value={checked}
            max={items.length || 1}
            aria-label="Проверено пунктов"
          ></progress>
        </footer>
      </div>
    </>
  )
}

export default App
