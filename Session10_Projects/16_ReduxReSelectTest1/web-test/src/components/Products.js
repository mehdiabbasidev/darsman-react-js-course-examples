import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { filterProducts } from '../redux/products/actions';
import { getFilteredProducts, getProductsLength } from '../redux/products/selectors';

const Products = () => {
  const products = useSelector(state => getFilteredProducts(state));
  const count = useSelector(state => getProductsLength(state))

  const dispatch = useDispatch();

  const [filterName, setFilterName] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterPrice, setFilterPrice] = useState('');
  
  const handleFilter = () => {
    dispatch(filterProducts(filterName, filterCategory, filterPrice));
  };

  return (
    <div>
      <h1>Product Count : {count}</h1>
      <h1>Product Filtering</h1>
      <div>
        <input
          type="text"
          placeholder="Name"
          value={filterName}
          onChange={e => setFilterName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          value={filterPrice}
          onChange={e => setFilterPrice(e.target.value)}
        />
        <select name="" id="" value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
          <option value="">select</option>
          <option value="hardware">hardware</option>
          <option value="mobile">mobile</option>
        </select>
        <button onClick={handleFilter}>Filter</button>
      </div>
      <hr />
      <ul>
        {products.map((product, index) => (
          <li key={index}>
            {product.name} - {product.category} - ${product.price}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Products;
