import React, { useEffect, useState } from 'react'
import axios from 'axios'

const ExpenseList = () => {

  const [product, setProduct] = useState([])

  // fetch data
  async function fetchData() {
    try {
      let res = await axios.get('http://localhost:5000/api/product/')
      console.log(res.data)
      setProduct(res.data.data || [])
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  // delete item
  async function deleteHandler(id) {
    try {
      const deleteData = await axios.delete(
        `http://localhost:5000/api/product/${id}`
      )

      console.log(deleteData.data)
      fetchData()

    } catch (error) {
      console.log(error)
    }
  }

  // update item
  async function updateHandler(id) {
    try {
      const updateData = await axios.put(
        `http://localhost:5000/api/product/${id}`,
        {
          name: "Updated Product",
          price: 500,
          stock: 10,
          category: "Foods"
        }
      )

      console.log(updateData.data)
      fetchData()

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className='bg-[#1e2939] min-h-screen w-full px-5 py-10 flex flex-col gap-5'>

      {
        product?.length === 0 ? (
          <p className='text-white text-center'>No Item Found</p>
        ) : (
          product?.map((items) => {

            const {
              name,
              stock,
              price,
              category,
              _id,
              createdAt,
              url
            } = items

            return (
              <div
                key={_id}
                className='flex flex-col md:flex-row md:items-center justify-between gap-5 border-b pb-5 text-white'
              >

                {/* LEFT SIDE */}
                <div className='flex items-center gap-4'>
                  <img
                    className='w-[80px] h-[80px] object-cover rounded'
                    src={url}
                    alt={name}
                  />

                  <div>
                    <h1 className='font-semibold'>Name: {name}</h1>
                    <h1>Stock: {stock}</h1>
                    <h1>Price: {price}</h1>
                    <h1>Category: {category}</h1>
                    <p className='text-sm text-gray-300'>
                      {new Date(createdAt).toDateString()}
                    </p>
                  </div>
                </div>

                {/* RIGHT SIDE BUTTONS */}
                <div className='flex gap-3'>
                  <button
                    onClick={() => deleteHandler(_id)}
                    className='border bg-red-500 px-3 py-1 rounded'
                  >
                    Delete
                  </button>

                  <button
                    onClick={() => updateHandler(_id)}
                    className='border bg-green-500 px-3 py-1 rounded'
                  >
                    Update
                  </button>
                </div>

              </div>
            )
          })
        )
      }

    </div>
  )
}

export default ExpenseList