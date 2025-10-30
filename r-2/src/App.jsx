 import React from 'react';
import Home from './components/Home';
import Detail from './components/Detail';
import { Routes, Route } from 'react-router-dom';

const App = () => {
  return (
    <div className='h-screen w-screen flex'>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/detail/:id' element={<Detail />} />
      </Routes>
    </div>
  );
};

export default App;
