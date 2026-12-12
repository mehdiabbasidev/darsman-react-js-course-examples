import { FILTER_PRODUCTS } from './ActionTypes';

const initialProductsState = [
  { name: 'CPU', category: 'hardware', price: 100, image: 'a.jpg' },
  { name: 'Galaxy note 10', category: 'mobile', price: 150 },
  { name: 'iphone 14 pro max', category: 'mobile', price: 300, image: 'b.jpg' },
  { name: 'RAM', category: 'hardware', price: 75 },
];

const productsReducer = (state = initialProductsState, action) => {
  switch (action.type) {
    case FILTER_PRODUCTS:


      const { filterName, filterCategory, filterPrice } = action.payload;
      let filteredProducts = [...initialProductsState];

      if (filterName) {
        filteredProducts = filteredProducts.filter(product =>
          product.name.toLowerCase().includes(filterName.toLowerCase())
        );
      }

      if (filterCategory) {
        filteredProducts = filteredProducts.filter(product =>
          product.category.toLowerCase().includes(filterCategory.toLowerCase())
        );
      }

      if (filterPrice) {
        filteredProducts = filteredProducts.filter(product =>
          product.price <= parseInt(filterPrice)
        );
      }
      return filteredProducts;

      
    default:
      return state;
  }
};

export { productsReducer };
