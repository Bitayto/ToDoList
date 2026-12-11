import { useState, useEffect } from "react";

function TaskForm({initialData, onSave, onCancel}){
    const isEditMode = Boolean(initialData)
    const [title, setTitle] = useState(initialData?.title || "")
    const [description, setDescription] = useState(initialData?.description || "")
    const [priority, setPriority] = useState(initialData?.priority || 1)
    const [error, setError] = useState("")

    useEffect(()=>{
        document.body.style.overflow = "hidden"
        return () => { document.body.style.overflow = "auto"; };
    }, [])

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!title.trim()) {
            setError("Vui lòng nhập tên công việc");
            return;
        }
        setError("");
        onSave({ title: title.trim(), description: description.trim(), priority });
    }

    
    return(
        <div id="overlay" className="fixed inset-0 z-900 bg-slate-200 flex items-center justify-center p-4">
            <form onSubmit={handleSubmit} className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 p-6" onClick={(e)=> {e.stopPropagation()}} id="form-task">
                <h2 className="text-4xl font-bold text-cyan-700 text-center">{isEditMode ? "Chỉnh sửa công việc" : "Tạo công việc mới"}</h2>
                <label className="block text-xl font-medium text-cyan-800">Title:</label>
                <input className="w-full px-4 py-3 text-sm bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                id="nhap-title" type="text" name="Tên việc" value={title} onChange={(e) => {setTitle(e.target.value)}}></input><br />
                <label className="block text-xl font-medium text-cyan-800">Description:</label>
                <input className="w-full px-4 py-3 text-sm bg-white border border-slate-300 rounded-lg placeholder: text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                type="text" name="Mô tả công việc" value={description} onChange={(e) => {setDescription(e.target.value)}}></input><br />
                <label className="block text-xl font-medium text-cyan-800">Priority:</label>
                <input className="w-full h-5 py-2 bg-blue-200 rounded-lg appearance-none cursor-pointer "
                type="range" name="Mức độ quan trọng" value={priority} onChange={(e)=> setPriority(Number(e.target.value))} min={1} max={5}/><br />
                {error && <p id="loi-form">{error}</p>}
                <div className="flex justify-between items-center p-4">
                    <button type="button" id="huy-form" onClick={onCancel} className="inline-flex items-center justify-center px-4 py-2 text-blue-300 text-lg bg-amber-200 hover:bg-amber-400 text-emerald-700 rounded-lg transition cursor-pointer">Hủy</button>
                    <button type="submit" id="submit-form" className="inline-flex items-center justify-center px-4 py-2 text-blue-300 text-lg bg-blue-100 hover:bg-blue-300 text-emerald-700 rounded-lg transition cursor-pointer">Gửi</button>
                </div>
            </form>
        </div>
    )
}

export default TaskForm