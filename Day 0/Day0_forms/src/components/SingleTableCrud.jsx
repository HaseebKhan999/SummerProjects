import { useState } from 'react'
function SingleTableCRUD() {

  const [students, setStudents] = useState([])
  const [nextId, setNextId] = useState(1)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    rollno: '',
    dept: '',
    gpa: ''
  })

  function handleChange(e) {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  function handleSubmit(e) {
    e.preventDefault() 
    if (!formData.name || !formData.rollno || !formData.dept || !formData.gpa) {
      alert('Please fill in all fields')
      return
    }

    if (editingId !== null) {
      setStudents(students.map(s =>
        s.id === editingId ? { id: editingId, ...formData } : s
      ))
      setEditingId(null)

    } else {
      setStudents([...students, { id: nextId, ...formData }])
      setNextId(nextId + 1)
    }

    setFormData({ name: '', rollno: '', dept: '', gpa: '' })
  }


  function handleEdit(student) {
    setFormData({
      name: student.name,
      rollno: student.rollno,
      dept: student.dept,
      gpa: student.gpa
    })
    setEditingId(student.id)
  }

  function handleDelete(id) {
    setStudents(students.filter(s => s.id !== id))
  }
  function handleCancel() {
    setEditingId(null)
    setFormData({ name: '', rollno: '', dept: '', gpa: '' })
  }

  return (
    <div className="section">
      <h2>Task 1 — Single Form, Single Table</h2>

      <form onSubmit={handleSubmit} className="form-card">

        <div className="form-row">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"           
              value={formData.name}   
              onChange={handleChange} 
              placeholder="e.g. Haseeb Khan"
            />
          </div>

          <div className="form-group">
            <label>Roll Number</label>
            <input
              type="text"
              name="rollno"
              value={formData.rollno}
              onChange={handleChange}
              placeholder="e.g. 2022-CS-45"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Department</label>
            <select name="dept" value={formData.dept} onChange={handleChange}>
              <option value="">Select department</option>
              <option value="CS">Computer Science</option>
              <option value="EE">Electrical Engineering</option>
              <option value="MATH">Mathematics</option>
            </select>
          </div>

          <div className="form-group">
            <label>GPA</label>
            <input
              type="number"
              name="gpa"
              value={formData.gpa}
              onChange={handleChange}
              placeholder="e.g. 3.75"
              step="0.01" min="0" max="4"
            />
          </div>
        </div>

        <div className="form-actions">
          {editingId !== null && (
            <button type="button" onClick={handleCancel} className="btn-secondary">
              Cancel
            </button>
          )}
          <button type="submit" className="btn-primary">
            {editingId !== null ? 'Update Student' : 'Add Student'}
          </button>
        </div>
      </form>
      <table className="data-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Roll No.</th>
            <th>Department</th>
            <th>GPA</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="6" className="empty-row">No students yet</td>
            </tr>
          ) : (
            students.map((student, index) => (
              <tr key={student.id}>
                <td>{index + 1}</td>
                <td>{student.name}</td>
                <td>{student.rollno}</td>
                <td>{student.dept}</td>
                <td>{parseFloat(student.gpa).toFixed(2)}</td>
                <td>
                  <button onClick={() => handleEdit(student)} className="btn-edit">Edit</button>
                  <button onClick={() => handleDelete(student.id)} className="btn-delete">Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default SingleTableCRUD