 import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from '../Utils/axios';
import Loading from './Loading';

const Detail = () => {
  const [product , setProduct] = useState(null);
  const { id } = useParams();

  const getsingleProduct = async () => {
    try {
      const { data } = await axios(`/products/${id}`);
      setProduct(data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getsingleProduct();
  }, []);

  return product ? (
    <div className='w-[75%] flex items-center justify-center h-full bg-white m-auto p-[10%] '>
      <img className='w-[50%] h-[60%] object-cover rounded-lg shadow-lg'
           src={product.image} alt="" />
      <div className='content ml-3 p-4'>
        <h1 className='text-xxl font-bold'>{product.title}</h1>
        <h2 className='mb-3'>${product.price}</h2>
        <Link className='m-4 py-1 px-2 border rounded-blue-200'>edit</Link>
        <Link className='m-4 py-1 px-2 border rounded-blue-200'>delete</Link>
      </div>
    </div>
  ) : (
    <Loading />
  );
};

export default Detail;
