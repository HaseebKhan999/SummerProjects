import SingleTableCRUD from './components/SingleTableCRUD'
import MultiTableCRUD from './components/MultiTableCRUD'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <h1>MERN CRUD FORMS</h1>
      <SingleTableCRUD />
      <MultiTableCRUD />
    </div>
  )
}

export default App