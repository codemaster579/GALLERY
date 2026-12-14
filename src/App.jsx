
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card.jsx'

const App = () => {
  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)

  const getData = async () => {
    try {
      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=15`
      )
      setUserData(response.data)
    } catch (error) {
      console.log('Error fetching images:', error)
    }
  }

  useEffect(() => {
    getData()
  }, [index])

  return (
    <div className="bg-black min-h-screen w-full text-white p-2 sm:p-4 flex flex-col">

      {/* Image Gallery */}
      <div className="grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 w-full">

        {userData.length > 0 ? (
          userData.map((elem) => (
            <div key={elem.id} className="w-full min-w-0">
              <Card elem={elem} />
            </div>
          ))
        ) : (
          <div className="col-span-full flex justify-center items-center min-h-[60vh]">
            <h3 className="text-gray-300 text-sm font-semibold">
              Loading...
            </h3>
          </div>
        )}

      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-3 sm:gap-6 py-8">

        <button
          disabled={index === 1}
          className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold disabled:opacity-50"
          onClick={() => setIndex(index - 1)}
        >
          Prev
        </button>

        <h4 className="text-sm whitespace-nowrap">
          Page {index}
        </h4>

        <button
          className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold"
          onClick={() => setIndex(index + 1)}
        >
          Next
        </button>

      </div>

    </div>
  )
}

export default App
