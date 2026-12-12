import { createSelector } from 'reselect';

const getProducts = state => state;
const getProductsCount = state => state.length

export const getFilteredProducts = createSelector(
  [getProducts],
  (products ) =>products
);


export const getProductsLength=createSelector(
  [getProductsCount],
  (count)=> count
)

