import axios from 'axios'
import { useEffect } from 'react'
const App =  () => {

  // async function fetchData() {
  //   const response = await fetch ('https://jsonplaceholder.typicode.com/comments')
  //   console.log(response)

  //   const data = await response.json()
  //   console.log(data)
  // }


  async function fetchData() {
    const response = await axios.get('https://jsonplaceholder.typicode.com/comments')
    console.log(response.data)
  }

  // if we need to initate this api call on the page load
   
  useEffect(() => {
    fetchData()
    
  }, [])

  return (
    <div>
      <h1>API Calls</h1>
      <button onClick={fetchData}>Send</button>
      
    </div>
  )

}

export default App