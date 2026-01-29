import React from 'react';
import { Link, useLocation, useParams, useNavigate } from 'react-router-dom';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import Message from '../component/Message';
import Loader from '../component/Loader';
import FormContainer from '../component/FormContainer';
import { login } from '../actions/userActions';

function LoginScreen() {
    const [username, setUsername] = React.useState('');
    const [password, setPassword] = React.useState('');
    const dispatch = useDispatch();
    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(login(username, password));
    }
  return (
    <FormContainer>
        <h1>Sign In</h1>
        <Form onSubmit= {submitHandler}>
            <Form.Group controlId='username'>
                <Form.Label>Username</Form.Label>
                <Form.Control
                type='text'
                placeholder='Enter username'
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                ></Form.Control>
            </Form.Group>

            <Form.Group controlId='password'>
                <Form.Label>Password</Form.Label>
                <Form.Control
                type='password'
                placeholder='Enter password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                ></Form.Control>
            </Form.Group>
            <br></br>
            <Button type='submit' variant='primary'>
                Sign In, Kupal
            </Button>
        </Form>
    </FormContainer>
  )
}

export default LoginScreen