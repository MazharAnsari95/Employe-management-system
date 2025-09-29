import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {

    const [userData,setUserData]=useContext(AuthContext)
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [date, setDate] = useState('')
    const [asignTo, setAsignTo] = useState('')
    const [category, setCategory] = useState('')
    const [newTask, setNewTask] = useState({})
    const submitHandler = (e) => {
        e.preventDefault()
        setNewTask({
            title,
            description,
            date,
            category,
            asignTo,
            active: false,
            newTask: true,
            failed: false,
            completed: false
        })
        const data = userData
        
        userData.forEach(function (elem) {
            if (asignTo == elem.firstName) {
                elem.tasks.push(newTask)
                elem.taskStats.newTask=elem.taskStats.newTask+1
               


            }

        })
       setUserData(data)
   console.log(data)
        setTitle('')
        setCategory('')
        setAsignTo('')
        setDate('')
        setDescription('')
    }

    return (
        <div className='p-5 bg-[#1c1c1c] mt-5 rounded'
        >
            <form onSubmit={(e) => {
                submitHandler(e)
            }} className='flex  flex-wrap w-full items-start justify-between'
            >
                <div className='w-1/2'>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
                        <input
                            value={title}
                            onChange={(e) => {
                                setTitle(e.target.value)
                            }}
                            className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="text" placeholder='Make a UI design'
                        />
                    </div>

                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
                        <input
                            value={date}
                            onChange={(e) => {
                                setDate(e.target.value)
                            }} className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="date" />
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Assing to</h3>
                        <input
                            value={asignTo}
                            onChange={(e) => {
                                setAsignTo(e.target.value)
                            }} className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="text" placeholder='employe name' />
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>category</h3>
                        <input value={category}
                            onChange={(e) => {
                                setCategory(e.target.value)
                            }} className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="text" placeholder='design,dev,etc' />
                    </div>
                </div>

                <div className='w-2/5 flex flex-col items-start'>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
                    <textarea value={description} onChange={(e) => {
                        setDescription(e.target.value)
                    }} className=' h-44 text-sm  mt-4 py-2 px-4  rounded outline-none bg-transparent border-[1px] border-gray-400 w-full' name="" id="">

                    </textarea>
                    <button className='w-full bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4  '>Create Task</button>
                </div>


            </form>
        </div>
    )
}

export default CreateTask
