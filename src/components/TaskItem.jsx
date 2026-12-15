function TaskItem({title, task, onToggleComplete, onEdit, onDelete}){
    return(
        <li className="grid grid-cols-4 py-4">
            <div id="noi-dung-task" className="col-span-3 bg-slate-100/80 border border-slate-200 rounded-xl p-4">
                <h3 className="text-3xl font-semibold text-blue-800">{task.title}</h3><br />
                {task.description ? (<p className="text-xl w-full break-words">{task.description}</p>) : (<p className="text-xl w-full break-words">Không rõ</p>)}
                <p className="text-xl font-medium w-full break-words ">Độ ưu tiên: {task.priority}</p>
                {task.completeAt && <p className="text-xl font-light w-full break-words ">Hoàn thành lúc: {new Date(task.completeAt).toLocaleString()}</p>}
            </div>
            <div className="flex flex-col items-center justify-around">
                {onToggleComplete && (<button className="bg-amber-50 p-2 border-slate-200 rounded-2xl hover:bg-amber-200 text-lg min-w-4/5 p-2 hover:cursor-pointer"
                 onClick={() => onToggleComplete(task._id)}>Hoàn thành</button>)}
                {onEdit && (<button className="bg-amber-50 p-2 border-slate-200 rounded-2xl hover:bg-amber-200 text-lg min-w-4/5 p-2 hover:cursor-pointer"
                onClick={()=> onEdit(task) }>Sửa</button>)}
                {onDelete && (<button className="bg-amber-50 p-2 border-slate-200 rounded-2xl hover:bg-amber-200 text-lg min-w-4/5 p-2 hover:cursor-pointer"
                onClick={() => {
                    if (window.confirm("Bạn chắc chắn muốn xóa?")) onDelete(task._id)
                }}>Xóa</button>)}
            </div>
        </li>
    )
}

export default TaskItem