import { useState, useEffect } from 'react'
import{
  getTasks,
  createTask,
  updateTask,
  deleteTask
} from './services/taskApi'
import './index.css'
import TaskList from './components/TaskList'
import TaskForm from './components/TaskForm'

function App() {
  const [tasks, setTask] = useState([])
  // form co dang mo hay ko
  const [isOpenform, setIsOpenForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  useEffect(()=>{
    const getAllTasks = async () => {
      try{
        const tasks = await getTasks();
        setTask(tasks);
      }catch(error){
        console.error("Lỗi tải danh sách công việc", error.response?.data?.message || error.message);
      }
    }
    getAllTasks();
  }, []);

  const handleCreateTask = async (newTask) => {
    try {
      const created = await createTask({...newTask, completed: false});
      setTask(prev => [...prev, created]);
    } catch (error) {
      console.error("Lỗi tạo công việc", error.response?.data?.message || error.message);
    }
  }

  const handleEditTask = async (id, updatedTask) => {
    try {
      const updated = await updateTask(id, updatedTask);
      setTask(prev => prev.map(task => task._id === id ? updated : task));
    } catch (error) {
      console.error("Lỗi chỉnh sửa công việc", error.response?.data?.message || error.message);
    }
  }

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      setTask(prev => prev.filter(task => task._id !== id));
    } catch (error) {
      console.error("Lỗi xóa công việc", error.response?.data?.message || error.message);
    }
  }

  const handleOpenCreate = () => {
    if(isOpenform) return;
    setIsOpenForm(true);
    setEditingTask(null);
  }

  const handleOpenEdit = (task) => {
    if(isOpenform) return;
    setIsOpenForm(true);
    setEditingTask(task);
  }

  const handleCloseForm = () => {
    setIsOpenForm(false);
    setEditingTask(null);
  }

  const handleSaveTask = async (task) => {
    if(editingTask){
      await handleEditTask(editingTask._id, task);
    } else {
      await handleCreateTask(task);
    }
    handleCloseForm();
  }

  const handleCompleteTask = async (id) => {
    try{
      const updated = await updateTask(id, {completed: true});
      setTask(prev => prev.map(task => task._id === id ? updated : task));
    } catch (error){
      console.error("Lỗi hoàn thành công việc", error.response?.data?.message || error.message);
    }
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
          <div id='not-done'><TaskList className onDelete={handleDeleteTask} onEdit={handleOpenEdit} onToggleComplete={handleCompleteTask} tasks={tasks.filter(task => !task.completed)} title="Đang thực hiện"/></div>
          <div id='done'><TaskList onDelete={handleDeleteTask} tasks={tasks.filter(task => task.completed)} title="Đã hoàn thành"/></div>
        </div>
      </main>
    </>
  )
}

export default App
