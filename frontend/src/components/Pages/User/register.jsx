import { useFormik } from "formik";
import * as Yup from 'yup'
import React from "react";
import { Container, Form, Button } from "react-bootstrap";
import { useDispatch } from "react-redux";
import axios from "axios";
import { register } from "../../redux/authSlice";
import { useNavigate } from "react-router-dom";

function Register() {

    const dispatch = useDispatch()
    const navigate = useNavigate()

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      role:''

    },
    validationSchema: Yup.object({
      name: Yup.string().required('Name is required'),
      email: Yup.string().email().required('Email is required'),
      password: Yup.string().min(6, "Password must be 6 characters").max(10, "Max 15 chars only").required('password required'),
      confirmPassword: Yup.string().oneOf([Yup.ref('password')],'password must match'),
      role:Yup.string().required('Role is required')
    }),
    onSubmit: async(values) => {

        try {
            
            const response = await axios.post('http://localhost:5000/user/signup',values)
            
            dispatch(register(response.data))

            alert('Registration Successful')

            formik.resetForm()

            Navigate('/signin')

        } catch ( error) {
            alert(
                error.response?.data?.message || 'Registration failed'
            )
        }

    }
  })
  return (
    <Container className="mt-5 w-50">

      <h2 className="mb-4 text-center">Register Form</h2>

      <Form onSubmit={formik.handleSubmit}>
    

        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>

          <Form.Control
            type="text"
            name="name"
            placeholder="Enter your name"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.name}
          />
          {formik.touched.name && formik.errors.name && (
            <div>{formik.errors.name}</div>
          )}
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>

          <Form.Control
            type="email"
            name="email"
            placeholder="Enter your email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
          />
          {formik.touched.email && formik.errors.email && (
            <div>{formik.errors.email}</div>
          )}
          
                <Form.Group className="mb-3">
            <Form.Label>Role</Form.Label>

            <Form.Select
                name="role"
                value={formik.values.role}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
            >
                <option value="">Select Role</option>
                <option value="user">User</option>
                <option value="admin">Admin</option>
            </Form.Select>

            {formik.touched.role && formik.errors.role && (
                <div>{formik.errors.role}</div>
            )}
        </Form.Group>

        </Form.Group>
         
        <Form.Group className="mb-3">
          <Form.Label>Password</Form.Label>

          <Form.Control
            type="password"
            name="password"
            placeholder="Enter password"
              onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.password}
          />
          {formik.touched.password && formik.errors.password && (
            <div>{formik.errors.password}</div>
          )}
          
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Confirm Password</Form.Label>

          <Form.Control
            type="password"
            name="confirmPassword"
            placeholder="Confirm password"
              onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.confirmPassword}
          />
          {formik.touched.confirmPassword && formik.errors.confirmPassword && (
            <div>{formik.errors.confirmPassword}</div>
          )}
          
        </Form.Group>

        <Button
          variant="dark"
          type="submit"
          className="w-100"
        >
          Register
        </Button>

      </Form>

    </Container>
  );
}

export default Register