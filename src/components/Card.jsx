
import React from 'react'

const Card = ({ elem }) => {
  return (
    <div className="bg-white text-black rounded-lg p-2 w-full h-full overflow-hidden">

      <img
        src={elem.download_url}
        alt={elem.author}
        className="w-full h-48 sm:h-52 md:h-56 object-cover rounded"
        loading="lazy"
      />

      <h3 className="font-semibold mt-2 text-sm sm:text-base truncate">
        {elem.author}
      </h3>

    </div>
  )
}

export default Card
