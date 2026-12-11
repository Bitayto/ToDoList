import { useState, useEffect } from 'react'
import './index.css'
import TaskList from './components/TaskList'
import TaskForm from './components/TaskForm'

function App() {
  const [tasks, setTask] = useState(() => {
    const save = localStorage.getItem('my_tasks')
    return save ? JSON.parse(save) : [];
  })
  const [doneTasks, setDoneTask] = useState(() => {
    const save = localStorage.getItem('my_done_task')
    return save ? JSON.parse(save) : [];
  })
  // form co dang mo hay ko
  const [isOpenform, setIsOpenForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  useEffect(()=>{
    localStorage.setItem('my_tasks', JSON.stringify(tasks))
    localStorage.setItem('my_done_task', JSON.stringify(doneTasks))
  }, [tasks, doneTasks])

  function createID(){
    return Date.now()
  }

  function createTask(newData){
    setTask(prev => [...prev, {...newData, id:createID()}])
  }

  function editTask(id, updatedData){
    setTask(prev => prev.map(task => task.id === id ? {...task, ...updatedData}: task))
  }

  const handleOpenCreate = () => {
    if(isOpenform) return
    setEditingTask(null)
    setIsOpenForm(true)
  }

  const handleOpenEdit = (task) => {
    if(isOpenform) return
    setEditingTask(task)
    setIsOpenForm(true)
  }

  const handleCloseForm = () => {
    setEditingTask(null)
    setIsOpenForm(false)
  }

  const handleSaveTask = (formData) => {
    editingTask ? editTask(editingTask.id, formData) : createTask(formData)
    handleCloseForm()
  }

  function deleteTask(id){
    setTask(prev => prev.filter(task => task.id !== id))
  }

  function completeTask(id){
    const movedTask = tasks.find(t=> t.id === id)
    setDoneTask(prev => [...prev, {...movedTask, completeAt: Date.now()}])
    setTask(prev => prev.filter(task => task.id !== id))
  }

  function deleteCompleteTask(id){
    setDoneTask(prev => prev.filter(task => task.id !== id))
  }

  return (
    <>
      <div className='p-8 sticky z-100 top-0 mb-4 bg-slate-50 border border-slate-200 min-h-16'>
        <nav className='h-full w-full'>
          <div id='nav' className='grid h-full w-full grid-cols-2'>
            <h1 id='nav-header' className='text-6xl font-bold'>To Do List</h1>
            <ul id='dieu-huong' className='flex justify-around items-center border border-l-slate-600 border-y-0 border-r-0'>
              <li id='nav-not-done'><a href='#not-done' className='text-sm font-medium text-slate-600 hover:text-indigo-200 transition-colors shadow-cyan-950'>Việc cần Làm</a></li>
              <li id='nav-done'><a href='#done' className='text-sm font-medium text-slate-600 hover:text-indigo-200 transition-colors shadow-cyan-950'>Việc đã xong</a></li>
              <li id='nav-them'><a href='#create-task' className='text-sm font-medium text-slate-600 hover:text-indigo-200 transition-colors shadow-cyan-950'>Tạo việc</a></li>
            </ul>
          </div>
        </nav>
      </div>
      <main className='flex flex-col justify-center items-center p-4 w-full'>
        <button id='create-task' className=' bg-indigo-300 hover:bg-indigo-500 text-cyan-900 hover:text-white text-2xl font-medium px-3 py-1.5 rounded-lg' onClick={handleOpenCreate} disabled={isOpenform}>+ Thêm việc</button>
        {isOpenform && (<TaskForm initialData={editingTask} onSave={handleSaveTask} onCancel={handleCloseForm}></TaskForm>)}
        <div  className='grid grid-cols-1 md:grid-cols-2 gap-6 items-start p-4 max-w-full'>
          <div id='not-done'><TaskList className onDelete={deleteTask} onEdit={handleOpenEdit} onToggleComplete={completeTask} tasks={tasks} title="Đang thực hiện"/></div>
          <div id='done'><TaskList onDelete={deleteCompleteTask} tasks={doneTasks} title="Đã hoàn thành"/></div>
        </div>
      </main>
    </>
  )
}

export default App
