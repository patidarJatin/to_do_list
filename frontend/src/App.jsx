import React from 'react'
import Routing from './utils/Routing'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div className='w-full min-h-screen bg-gray-100 flex justify-center'>
      <div className='w-[70vw] bg-white mt-10 mb-20 mx-auto rounded-md shadow-xl px-10 py-5 '>
       <Navbar/>
       <h1 className='text-2xl font-bold font-sans mb-3'>All Tasks</h1>
       <Routing/>
       </div>
    </div>
  )
}

export default App
