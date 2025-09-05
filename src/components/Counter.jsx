import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { decrement, increment } from '../features/countSlice.js';
import "./counter.css"

function Counter() {
    const counting = useSelector((state) => state.counter.count)
    const dispatch = useDispatch()

    const handleIncrement = () => {
        dispatch(increment());
    }

    const handleDecrement = () => {
        dispatch(decrement());
    }

    return (
        <div>
            <div id='counter-box'>
                <h1>{counting}</h1>
                <button onClick={handleIncrement}>Increment</button>
                <button onClick={handleDecrement}>Decrement</button>
            </div>
        </div>
    );
}

export default Counter
