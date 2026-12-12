import {FILTER_PRODUCTS} from './ActionTypes';

export const filterProducts = (filterName, filterCategory, filterPrice) => ({
  type: FILTER_PRODUCTS,
  payload: { filterName, filterCategory, filterPrice }
});
