import React from 'react';
import { useSelector, useDispatch } from 'react-redux';


function Home() {
  const counting = useSelector((state) => state.counter.count);
  return (
    <div>
      <h1>Hello World</h1>
      <h1>{counting}</h1>
    </div>
  )
}

export default Home
