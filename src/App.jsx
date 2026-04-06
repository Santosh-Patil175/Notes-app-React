import React, { useState } from 'react'

const App = () => {

  // State for note title
  const [title, setTitle]= useState('')

  // State for note details/description
  const [detail, setdetail]= useState('')

  // State to store all notes
  const[task, setTask]= useState([])

  // Function to handle form submission
  const submithandler=(e)=>{
    e.preventDefault() // Prevent page reload
    
    // Create a copy of existing tasks
    const Copytask=[...task]

    Copytask.push({title, detail})

    setTask(Copytask)

    setTitle('')
    setdetail('')
  }

  // Function to delete a note by index
  const DeleteNote= (idx)=>{
    // Create a copy of tasks
    const taskcopy= [...task]

    taskcopy.splice(idx,1)

    setTask(taskcopy)
  }
  
  return (
    <div className='h-screen lg:flex bg-gray-950 text-white'>

      {/* Form Section */}
      <form onSubmit={(e)=>{
        submithandler(e)
      }} className='flex flex-col gap-4 lg:w-1/2  p-10 w-full ' >

        <h1 className='text-xl font-bold'>Add Notes</h1>

      {/* First Input for Heading */}
        <input type="text" placeholder='Enter Notes Heading' className='px-5 py-2 rounded border-2 ' value={title} onChange={(e)=>{
          setTitle(e.target.value)
        }} />

        {/* Textarea for Note Details */}
        <textarea placeholder='Enter Details' name="" id="" className='px-5 h-20 py-2 rounded border-2 ' value={detail} onChange={(e)=>{
          setdetail(e.target.value)
        }} ></textarea>

        {/* Submit Button */}
        <button className='bg-white text-black px-5 py-2 rounded '>Add Note</button>

        
      </form>
      {/* Notes Display Section */}
      <div className=' lg:w-1/2 bg-gray-500 lg:border-l-2 p-10 '>

      <h1 className='text-xl font-bold'>Your Notes</h1>

      <div className='flex flex-wrap gap-5 mt-5 h-full overflow-auto'>

         {/* Loop through notes */}
        {task.map(function(elem,idx){
          return <div key={idx} className='flex justify-between flex-col items-start relative h-52 w-40 bg-white text-gray-700 rounded-xl pt-9 pb-4 px-4'>
            <div>
              {/* Display Title */}
            <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>

            {/* Display Details */}
            <p className='mt-4 leading-tight text-medium text-gray-500'>{elem.detail}</p>
            </div>

            {/* Delete Button */}
           <button onClick={()=>{
            DeleteNote(idx)
           }} className='w-full cursor-pointer active:scale-90 bg-red-500 p-1 text-xs rounded font-bold '>Delete</button>
          </div>
        })}
        


      </div>
      </div>

    </div>
  )
}

export default App
