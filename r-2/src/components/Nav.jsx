 import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ProductContext } from '../Utils/Context';

const Nav = () => {
  const [products] = useContext(ProductContext);

  const distinct_category = products
    ? [...new Set(products.map((p) => p.category))] : [];

  return (
    <nav className='w-[15%] h-full bg-amber-100 flex flex-col pt-5 items-center'>
      <hr className='w-[80%] my-3' />
      <h1>Category</h1>

      <div className='w-[80%]'>
        {/* 👇 Show All Button */}
        <Link
          to="/"
          className='bg-green-700 text-white px-3 py-1 mb-3 rounded block'
        >
          Show All
        </Link>

        {/* 👇 Category Buttons */}
        {distinct_category.map((c, i) => (
          <Link
            key={i}
            to={`/?category=${encodeURIComponent(c)}`}
            className='bg-amber-900 text-white px-3 py-1 mb-3 rounded block'
          >
            {c}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Nav;
