import React, {useState, useContext} from "react";
import { authContext, AuthContext } from "../context/authContext";
import { Container, Form, Button, Card, Allert } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
    const [formData, setFormData] = useSatate({
        email:'',
        password:'',
        password: ' ',
        confirmPassword: ' ',

    });
    const [error, setError] = useState('');
    const { Register } = useContext(authContext);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(' ');

        if(formData.password !== formData.confirmPassword)  {
            setError('password tidak sama');
            return;

        }


        try {
            const {confirmPassword, ... userData} = formData;
            await Register(userData);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Register failed');
        }
    };

    return (
            <Container className="mt-5">
                <div className="justify-content-center row">
                    <Card>
                        <Card.Body>
                            <h2 className="text-center mb-4">Login</h2>
                            {error && <Allert variant ="dange"> {error}</Allert>}
                            <Form.Group className="mb-3">
                                <Form.Label>Email</Form.Label>
                                <Form.Control type="text" name="username" value={formData.username} onChange={handleChange} required/>
                                <Form.Label>Password</Form.Label>
                                <Form.Control type="email" name="email" value={formData.password} onChange={handleChange} required/>
                                <Form.Label> Konfirmasi Password </Form.Label>
                                <Form.Control type="password" name="confirmpassword" value={formData.confirmPassword} onChange={handleChange} required/>
                            </Form.Group>
                            <Button variant ="primary" type="submit" className="w-100"> Login </Button>
                            <div className="text-center- mt-3">
                                tidak punya akun? <Link to="/register">Register Disini</Link>
                            </div>
                        </Card.Body>
                    </Card>
                </div>
            </Container>
        );
};

export default Register;