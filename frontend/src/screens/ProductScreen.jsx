import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Col, ListGroup, Row, Image, Card, Button } from 'react-bootstrap';
import Rating from '../component/Rating';
import { Link } from 'react-router-dom';
import axios from 'axios';

function ProductScreen() {
    const {id} = useParams()
    const [product, setProduct] = useState({});

    useEffect(() => {
    async function fetchProduct() {
        const { data } = await axios.get(`http://127.0.0.1:8000/api/products/${id}`);
        setProduct(data)
    }
    fetchProduct()
    }, [])
  return (
    <div>
        <Link to ='/'className='btn btn-light my-3'>Home</Link>
        <Row>
            <Col md={6}>
                <Image src={product.image} alt={product.name} fluid />
            </Col>
            <Col md={3}>
                <ListGroup>
                    <ListGroup.Item>
                        <h3>{product.name}</h3>
                    </ListGroup.Item>
                    <ListGroup.Item>
                        Price: ${product.price}
                    </ListGroup.Item>
                    <ListGroup.Item>
                        Description: {product.description}
                    </ListGroup.Item>
                    <ListGroup>
                        <Rating color={'#f8e825'} value={product.rating} text={`${product.numReviews} reviews`} />
                    </ListGroup>
                </ListGroup>
            </Col>
            <Col md={3}>
                <Card>
                    <ListGroup>
                        <ListGroup.Item>
                            <Row>
                                <Col>Price</Col>
                                <Col><strong>${product.price}</strong></Col>
                            </Row>
                        </ListGroup.Item>

                        <ListGroup.Item>
                            <Col>Status</Col>
                            <Col>{product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}</Col>
                        </ListGroup.Item>
                        <ListGroup.Item>
                            <Button
                            className='btn-block'
                            type='button'
                            disabled={product.countInStock === 0}
                            >
                                Add to Cart
                            </Button>
                        </ListGroup.Item>
                    </ListGroup>
                </Card>
            </Col>
        </Row>
    </div>
    
  )
}

export default ProductScreen