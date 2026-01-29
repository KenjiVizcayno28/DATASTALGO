import React from 'react'
import { Card } from 'react-bootstrap';
import Rating from './Rating';
import {Link} from 'react-router-dom';

function Product({product}) {
  return (
    <Card className='my-3 p-3 rounded border-1'>
        <Link to={`/product/${product._id}`}>
            <Card.Img src={product.image} variant='top' />
        </Link>
        <Card.Body>
            <Card.Text as='div'
                ><Link to={`/product/${product._id}`}
                style = {{textDecoration: 'none', color: 'black'}}
                >
                <Card.Title as='div'>
                    <strong>{product.name}</strong>
                </Card.Title>
            </Link>
            </Card.Text>

            <Card.Text as='div'>
                <Rating color={'#f8e825'} value={product.rating} text={`${product.numReviews} reviews`} />
            </Card.Text>    

            <Card.Text as='h3'>${product.price}</Card.Text>
        </Card.Body>
    </Card>
  );
}

export default Product