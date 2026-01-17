import React from "react";

class Product extends React.Component {

    constructor(props) {
        super(props)
    }

    render() {

      return (
        <article className="product-card" id={this.props.id}>
          <div className="image-container">
            <img src={this.props.images[0]} alt={this.props.title} />
            <span className="category-badge">{this.props.category}</span>
          </div>

          <div className="product-info">
            <h3 className="product-title">{this.props.title}</h3>
            <p className="product-description">{this.props.description}</p>

            <div className="product-footer">
              <span className="price">{`${this.props.price} $`}</span>
              <button className="details-button">View details</button>
            </div>
          </div>
        </article>
      );

    }


}

export default Product