import './App.css'
import React from 'react';
import Product from './Product';

class App extends React.Component {

  state = { products: [] };

  async componentDidMount() {

    try {

      const response = await fetch("https://dummyjson.com/products");

      if(!response.ok) throw new Error (`${response.status} ${response.statusName}`)

      const products = await response.json()
      this.setState({products: products,})

      
    } catch (error) {
      console.error(`Произошла ошибка: ${error}`)
      this.setState({products: []})
    }

  }

  render() {
    <>
      <div className="container">
        <header class="page-header">
          <h1 class="main-title">Premium Collection</h1>
          <div class="title-underline"></div>
          <p class="subtitle">
            Explore our curated selection of top-rated products
          </p>
        </header>
        <div className="product-grid">
          {this.state.products.map((product) => (
            <Product
              key={product.id}
              id={product.id}
              title={product.title}
              description={product.description}
              price={product.price}
              category={product.category}
            />
          ))}
        </div>
      </div>
    </>;
  }
  
}

export default App
