import TaskItem from './TaskItem'

function TaskList({title, tasks, onToggleComplete, onEdit, onDelete}){
    return(
        <section className="bg-slate-100/80 border border-slate-200 rounded-xl p-4">
            <h2 className='text-3xl text-center font-bold text-cyan-600'>{title}</h2>

            {tasks.length === 0 ? (<p className='text-center text-xl font-light'>Chưa có công việc cần làm</p>) : (<div>
                <ul>
                    {tasks.map((task) => (
                        <TaskItem
                            key={task._id}
                            onDelete={onDelete}
                            onEdit={onEdit}
                            onToggleComplete = {onToggleComplete}
                            task = {task}
                        />
                    ))}
                </ul>
            </div>)} 
        </section>
    )
}

export default TaskList