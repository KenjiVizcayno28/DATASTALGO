import React, { useEffect } from 'react';
import { Col, Row } from 'react-bootstrap';
import Product from '../component/Product';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import axios from 'axios';
import { useDispatch,useSelector } from 'react-redux';  
import { listProducts } from '../actions/productActions';
import Loader from '../component/Loader';
import Message from '../component/Message';

function HomeScreen() {
  const dispatch = useDispatch()
  const productList = useSelector((state) => state.productList);
  console.log(productList);
  const {error, loading, products} = productList;

useEffect(() => {
  dispatch(listProducts())
}, []);

  return (
    <div>
      {loading ? (<Loader/>) : error ? (<Message variant='danger'>{error.message}</Message>) : 
      (
        <>
        <h1>Products for Sale</h1>
        <Row>
            {products.map((product) => (
                <Col key={product._id} sm={12} md={6} lg={4} xl={3}>
                  <Product product={product} />
                </Col>
            ))}
        </Row>
        </>
      )}
    </div>
  )

}


export default HomeScreen