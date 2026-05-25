import axios from 'axios';
import React, { useState } from 'react'
import ExpenseList from '../component/ExpenseList';

const Product = () => {

    const [todos, setTodos] = useState([]);

    const categoriesItems = [
        'Foods',
        'Entertainment',
        'Mobile'
    ];

    const [items, setItems] = useState({
        name: "",
        category: "",
        stock: "",
        price: "",
        completedTask: false,
        url: null
    });


    // submit handler
    async function submitHandler(e) {

        e.preventDefault();

        const formData = new FormData();

        formData.append("name", items.name);
        formData.append("price", items.price);
        formData.append("stock", items.stock);
        formData.append("category", items.category);
        formData.append("url", items.url);

        console.log("FILE CHECK:", items.url);

        try {

            const res = await fetch(
                "http://localhost:5000/api/product",
                {
                    method: "POST",
                    body: formData
                }
            );

            const data = await res.json();

            console.log(data);

            alert("Product Added Successfully");

            // reset form
            setItems({
                name: "",
                category: "",
                stock: "",
                price: "",
                completedTask: false,
                url: null
            });

        } catch (err) {
            console.log(err);
        }
    }

    return (

        <div className='min-h-screen bg-gray-100 p-6'>

            {/* heading */}
            <div className='mb-8'>

                <h1 className='text-4xl font-bold text-center text-gray-800'>
                    Product Management
                </h1>

                <p className='text-center text-gray-500 mt-2'>
                    Add and manage your products easily
                </p>

            </div>


            {/* form container */}
            <div className='bg-white shadow-xl rounded-2xl p-6 max-w-7xl mx-auto'>

                <form
                    onSubmit={submitHandler}
                    className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                >

                    {/* product name */}
                    <div className='flex flex-col gap-2'>

                        <label className='font-semibold text-gray-700'>
                            Product Name
                        </label>

                        <input
                            className='border px-4 py-3 rounded-xl outline-none focus:border-blue-500'
                            type="text"
                            placeholder='Enter product name'
                            value={items.name}
                            onChange={(e) =>
                                setItems({
                                    ...items,
                                    name: e.target.value
                                })
                            }
                        />

                    </div>


                    {/* image */}
                    <div className='flex flex-col gap-2'>

                        <label className='font-semibold text-gray-700'>
                            Product Image
                        </label>

                        <input
                            className='border rounded-xl px-3 py-2 file:bg-blue-500 file:text-white file:border-none file:px-4 file:py-2 file:rounded-lg file:cursor-pointer'
                            type="file"
                            onChange={(e) => {

                                setItems({
                                    ...items,
                                    url: e.target.files[0]
                                });

                            }}
                        />

                    </div>


                    {/* price */}
                    <div className='flex flex-col gap-2'>

                        <label className='font-semibold text-gray-700'>
                            Price
                        </label>

                        <input
                            className='border px-4 py-3 rounded-xl outline-none focus:border-blue-500'
                            placeholder='Enter price'
                            value={items.price}
                            type="number"
                            onChange={(e) =>
                                setItems({
                                    ...items,
                                    price: e.target.value
                                })
                            }
                        />

                    </div>


                    {/* stock */}
                    <div className='flex flex-col gap-2'>

                        <label className='font-semibold text-gray-700'>
                            Stock
                        </label>

                        <input
                            className='border px-4 py-3 rounded-xl outline-none focus:border-blue-500'
                            placeholder='Enter stock'
                            value={items.stock}
                            type="number"
                            onChange={(e) =>
                                setItems({
                                    ...items,
                                    stock: e.target.value
                                })
                            }
                        />

                    </div>


                    {/* category */}
                    <div className='flex flex-col gap-2'>

                        <label className='font-semibold text-gray-700'>
                            Category
                        </label>

                        <select
                            className='border px-4 py-3 rounded-xl outline-none focus:border-blue-500'
                            value={items.category}
                            onChange={(e) =>
                                setItems({
                                    ...items,
                                    category: e.target.value
                                })
                            }
                        >

                            <option value="">
                                Select Category
                            </option>

                            {categoriesItems.map((item, index) => {

                                return (

                                    <option
                                        className='text-black'
                                        key={index}
                                        value={item}
                                    >
                                        {item}
                                    </option>

                                )
                            })}

                        </select>

                    </div>


                    {/* submit button */}
                    <div className='lg:col-span-3 flex justify-center mt-4'>

                        <button
                            type="submit"
                            className='bg-blue-500 hover:bg-blue-700 text-white px-10 py-3 rounded-xl text-lg transition-all duration-300 cursor-pointer'
                        >
                            Add Product
                        </button>

                    </div>

                </form>

            </div>


            {/* product list */}
            <div className='mt-10'>

                <ExpenseList />

            </div>

        </div>
    )
}

export default Product