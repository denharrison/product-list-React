import './App.css'
import React from 'react';
import Product from './Product';

class App extends React.Component {

  state = {
    products: [],
    currentPage: 1,
    itemsPerPage: 12,
    totalItems: 0,
  };

  async componentDidMount() {
    try {
      const response = await fetch("https://dummyjson.com/products");

      if (!response.ok)
        throw new Error(`${response.status} ${response.statusName}`);

      const products = await response.json();
      this.setState({
        products: products.products,
        totalItems: products.products.length,
      });
      
    } catch (error) {
      console.error(`Произошла ошибка: ${error}`);
      this.setState({ products: [] });
    }
  }

  handleNextPage = () => {
    const { currentPage, totalItems, itemsPerPage } = this.state;
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    if (currentPage < totalPages) {
      this.setState({ currentPage: currentPage + 1 });
    }
  };

  handlePrevPage = () => {
    if (this.state.currentPage > 1) {
      this.setState({ currentPage: this.state.currentPage - 1 });
    }
  };

  getCurrentPageProducts() {
    const { products, currentPage, itemsPerPage } = this.state;

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;

    return products.slice(startIndex, endIndex);
  }

  render() {
    const totalPages = Math.ceil(
      this.state.totalItems / this.state.itemsPerPage
    );

    return (
      <>
        <div className="container">
          <header className="page-header">
            <h1 className="main-title">Premium Collection</h1>
            <div className="title-underline"></div>
            <p className="subtitle">
              Explore our curated selection of top-rated products
            </p>
          </header>
          <div className="product-grid">
            {this.getCurrentPageProducts().map((product) => (
              <Product key={crypto?.randomUUID()} {...product} />
            ))}
          </div>
          <div className="pagination">
            <button
              onClick={this.handlePrevPage}
              className="pagination-btn prev"
            >
              Back
            </button>
            <div className="pagination-info">{`${this.state.currentPage} of ${totalPages}`}</div>
            <button
              onClick={this.handleNextPage}
              className="pagination-btn next"
            >
              Forward
            </button>
          </div>
        </div>
      </>
    );
  }
}

export default App
