import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'

function App() {

  const [userData, setUserData] = useState([])
  const [page, setPage] = useState(1)
  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=21`)
    console.log(response.data)
    setUserData(response.data)

  }
  useEffect(function () {
    setUserData([])
    getData()
  }, [page])

  let printUserData =  <h1 className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading...</h1>

  if (userData.length > 0) {
    printUserData = userData.map((ele) => {
      return <a key={ele.id} href={ele.url} target='_blank'>
        <div >
        <img className='h-[200px] w-[200px] rounded-2xl' src={ele.download_url} alt="" />
        <h4>{ele.author}</h4>
      </div>
      </a>
    })
  }
  return (
    <>

      <div className='bg-black h-screen w-full '>
        <div className='flex h-[20vh] w-full justify-center gap-4 py-12 px-5'>
          <button className='bg-green-400 shadow-lg shadow-green-400/50 px-5 py-3 text-2xl rounded-xl  active:bg-black active:text-green-400' onClick={() => {
            if (page > 1) { setPage(page - 1) }
          }}>Prev</button>
          <h1 className='text-white text-4xl m-2'>{page}</h1>
          <button className='bg-green-400 shadow-lg shadow-green-400/50 px-5 py-3 text-2xl rounded-xl  active:bg-black active:text-green-400' onClick={() => { setPage(page + 1) }}>Next</button>
        </div >
        <div className='text-white text-xl  h-[70vh] w-full p-5 flex justify-center flex-wrap gap-4 overflow-auto'>{printUserData}</div>

      </div>
    </>
  )
}

export default App
