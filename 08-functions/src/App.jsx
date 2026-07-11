import React from 'react'

const App = () => {
  

  
  return (
    <div>
     <input onChange={()=>{
      console.log('input par click hua hai')
     }} type="text" placeholder='Enter Name'/>
      


    </div>
  )
}

export default App