import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Orders = () => {

    const [products, setProducts] = useState([]);

    const categoriesItems = [
        "Electronics",
        "Clothes",
        "Shoes",
        "Food",
        "Accessories"
    ];

    // form state
    const [items, setItems] = useState({
        name: "",
        url: "",
        price: "",
        stock: "",
        category: "",
        quantity: 1
    });

    // fetch products
    async function datFect() {
        try {

            let data = await axios.get(
                "http://localhost:5000/api/product"
            );

            console.log(data.data.data);

            setProducts(data.data.data);

        } catch (error) {
            console.log(error.message);
        }
    }

    useEffect(() => {
        datFect();
    }, []);


    // submit handler
    function submitHandler(e) {

        e.preventDefault();

        console.log(items);

        alert("Order Submitted");

        setItems({
            name: "",
            url: "",
            price: "",
            stock: "",
            category: "",
            quantity: 1
        });
    }

    return (
        <div className='min-h-screen bg-gray-100 p-6'>

            {/* heading */}
            <div className='mb-8'>
                <h1 className='text-4xl font-bold text-center text-gray-800'>
                    Order Management
                </h1>

                <p className='text-center text-gray-500 mt-2'>
                    Create and manage orders easily
                </p>
            </div>


            {/* form */}
            <div className='bg-[#101828] shadow-lg rounded-2xl p-6 max-w-6xl mx-auto'>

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
                            className='border rounded-xl px-3 py-2 file:bg-blue-500 file:text-[#101828] file:border-none file:px-4 file:py-2 file:rounded-lg file:cursor-pointer'
                            type="file"
                            onChange={(e) =>
                                setItems({
                                    ...items,
                                    url: e.target.files[0]
                                })
                            }
                        />
                    </div>


                    {/* price */}
                    <div className='flex flex-col gap-2'>
                        <label className='font-semibold text-gray-700'>
                            Price
                        </label>

                        <input
                            className='border px-4 py-3 rounded-xl outline-none focus:border-blue-500'
                            type="number"
                            placeholder='Enter price'
                            value={items.price}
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
                            type="number"
                            placeholder='Enter stock'
                            value={items.stock}
                            onChange={(e) =>
                                setItems({
                                    ...items,
                                    stock: e.target.value
                                })
                            }
                        />
                    </div>


                    {/* quantity */}
                    <div className='flex flex-col gap-2'>
                        <label className='font-semibold text-gray-700'>
                            Quantity
                        </label>

                        <input
                            className='border px-4 py-3 rounded-xl outline-none focus:border-blue-500'
                            type="number"
                            placeholder='Enter quantity'
                            value={items.quantity}
                            onChange={(e) =>
                                setItems({
                                    ...items,
                                    quantity: e.target.value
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
                                        key={index}
                                        value={item}
                                    >
                                        {item}
                                    </option>
                                )
                            })}

                        </select>
                    </div>


                    {/* button */}
                    <div className='lg:col-span-3 flex justify-center mt-4'>

                        <button
                            type="submit"
                            className='bg-blue-500 hover:bg-blue-700 text-[#101828] px-10 py-3 rounded-xl text-lg transition-all duration-300 cursor-pointer'
                        >
                            Create Order
                        </button>

                    </div>

                </form>

            </div>


         

        </div>
    )
}

export default Orders