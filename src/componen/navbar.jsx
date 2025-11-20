import React, {useContext} from "react";
import {Form, Link, useNavigate} from "react-router-dom";
import {Navbar as BSNavbar, Nav, Container, Button } from "react-bootstrap";
import { authContext } from "../context/authContext";

const Navbar =  () => {
    const { user, logout } = useContext(authContext);
    const navigate = useNavigate ();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <BSNavbar bg="dark"  variant="dark" expand="lg">
            <Container>
                <BSNavbar.Brand as={Link} to="/"> Ractt Auth</BSNavbar.Brand>
                <BSNavbar.Toggle aria-controls="basic-navbar-nav">
                    <BSNavbar.Collapse id="basic-navbar-nav">
                <Nav className="me-auto">
                    <Nav.Link as={Link} to="/about">About</Nav.Link>
                    {user? (
                        <>
                            <Nav.Link as={link} to="/dashboard">Dashboard</Nav.Link>
                            <Nav.Link className="text-aligh">HALO, {user.username}</Nav.Link>
                            <Button variant="outline-light" size="sm"onClick={handleLogout}> Button </Button>
                        </>
                    ) : (
                        <>
                            <Nav.Link as ={Link} to="/login"> Login </Nav.Link>
                            <Nav.link as={Link} to="/register"> Register </Nav.link>

                            
                        </>
                    )}
                    </Nav>
                    </BSNavbar.Collapse>    
                </BSNavbar.Toggle>
            </Container>
        </BSNavbar>
    );

};

export default Navbar;