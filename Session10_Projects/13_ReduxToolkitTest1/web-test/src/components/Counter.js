import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { increment, decrement } from '../redux/counterSlice';

function Counter() {
  const dispatch = useDispatch();
  const count = useSelector(state => state.counter.count);

  return (
    <div>
      <h1>Counter :{count}</h1>
      <button onClick={() => dispatch(increment())}>Up</button>
      <button onClick={() => dispatch(decrement())}>Down</button>
    </div>
  );
}

export default Counter;
