 import React, { useContext, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Loading from '../components/Loading';
import Nav from './Nav';
import { ProductContext } from '../Utils/Context';
import axios from '../Utils/axios';

const Home = () => {
  const [products] = useContext(ProductContext);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const { search } = useLocation();

  // Safe category extraction
  const category = search.includes("=")
    ? decodeURIComponent(search.split("=")[1])
    : null;

  const getProductsByCategory = async () => {
    try {
      const { data } = await axios(`/products/category/${category}`);
      setFilteredProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (category && category !== 'All') {
      getProductsByCategory();
    } else {
      setFilteredProducts(products); // default to all products if no category or category is "All"
    }
  }, [category, products]);

  const productsToRender = category && category !== 'All' ? filteredProducts : products;

  return productsToRender ? (
    <>
      <Nav />
      <div className='w-[99%] h-full flex flex-wrap overflow-x-hidden overflow-y-auto m-auto'>
        {productsToRender.map((p) => (
          <Link
            key={p.id}
            to={`/detail/${p.id}`}
            className='mr-3 mb-3 card p-3 border shadow rounded w-[18%] h-[25vh] flex flex-col justify-center items-center'
          >
            <div
              className='w-full h-[80%] bg-contain bg-no-repeat bg-center hover:scale-110'
              style={{ backgroundImage: `url(${p.image})` }}
            ></div>
            <h1 className='text-sm text-center'>{p.title}</h1>
          </Link>
        ))}
      </div>
    </>
  ) : (
    <Loading />
  );
};

export default Home;
