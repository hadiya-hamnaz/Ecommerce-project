import axios from 'axios';
import React, { useState } from 'react';
import { Container, Card, Form, Button } from 'react-bootstrap';

function AddProduct () {
  const [product, setProduct] = useState({
    name: '',
    description: '',
    price: '',
    image: ''
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
     
    try {

     const token = localStorage.getItem('token')    

    const response = await axios.post( 
        'http://localhost:5000/product/create',
        product,{
            headers:{
                Authorization: `Bearer ${token}`
            }
        }
    )
    alert('product added sucessfully')
        
    } catch (error) {
        console.log(error);
        alert('failed')
        
    }
    
   

  };

  return (
    <Container className="mt-5">
      <Card className="p-4 shadow border-0">
        <h2 className="mb-4">Add Product</h2>
        
        <Form onSubmit={handleSubmit}>
          {/* Product Name */}
          <Form.Group className="mb-3">
            <Form.Label>Product Name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={product.name}
              onChange={handleChange}
              placeholder="Enter product name"
              required
            />
          </Form.Group>

          {/* Description */}
          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              name="description"
              value={product.description}
              onChange={handleChange}
              placeholder="Enter product description"
              rows={3}
              required
            />
          </Form.Group>

          {/* Price */}
          <Form.Group className="mb-3">
            <Form.Label>Price</Form.Label>
            <Form.Control
              type="number"
              name="price"
              value={product.price}
              onChange={handleChange}
              placeholder="Enter product price"
              step="0.01"
              required
            />
          </Form.Group>

          {/* Image URL */}
          <Form.Group className="mb-3">
            <Form.Label>Image URL</Form.Label>
            <Form.Control
              type="url"
              name="image"
              value={product.image}
              onChange={handleChange}
              placeholder="Enter image URL"
              required
            />
          </Form.Group>

          {/* Submit Button */}
          <Button variant="primary" type="submit">
            Add Product
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default AddProduct;