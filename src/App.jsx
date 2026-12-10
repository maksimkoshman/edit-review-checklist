import './App.css'
import ChecklistItems from './components/checklist-items/ChecklistItems'
import Entry from './components/entry/Entry'
import Filters from './components/filters/Filters'

function App() {
  return (
    <>
      <header className="title-bar">
        <span className="clipboard" aria-hidden="true"></span>
        <h1>Чек-лист проверки правки</h1>
      </header>

      <div className="checklist-body">
        <Entry />

        <Filters />

        <ChecklistItems />

        <footer className="checklist-status">
          <p className="checklist-count">
            Осталось проверить: <strong>2</strong>
          </p>
          <progress
            className="checklist-progress"
            value="1"
            max="3"
            aria-label="Проверено пунктов"
          ></progress>
        </footer>
      </div>
    </>
  )
}

export default App
