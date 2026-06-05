
import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

function Contact() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#fff",
        color: "#000",
      }}
    >
      <Container fluid>
        <Row style={{ minHeight: "100vh" }}>
          {/* Left Side */}
          <Col
            md={5}
            style={{
              backgroundColor: "#000",
              color: "#fff",
              padding: "80px 50px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <h1
              style={{
                fontSize: "4rem",
                fontWeight: "300",
                letterSpacing: "3px",
              }}
            >
              CONTACT
            </h1>

            <div
              style={{
                width: "70px",
                height: "2px",
                background: "#fff",
                margin: "25px 0",
              }}
            />

            <p
              style={{
                color: "#d9d9d9",
                lineHeight: "1.8",
              }}
            >
              We'd love to hear from you. Whether you have questions about our
              beauty products, orders, or collaborations, our team is here to
              help.
            </p>

            <div className="mt-5">
              <h5>Email</h5>
              <p style={{ color: "#cfcfcf" }}>
                support@beautystore.com
              </p>

              <h5>Phone</h5>
              <p style={{ color: "#cfcfcf" }}>
                +91 98765 43210
              </p>

              <h5>Location</h5>
              <p style={{ color: "#cfcfcf" }}>
                Kerala, India
              </p>
            </div>
          </Col>

          {/* Right Side */}
          <Col
            md={7}
            style={{
              padding: "80px 60px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <div style={{ width: "100%" }}>
              <h2
                style={{
                  marginBottom: "40px",
                  fontWeight: "300",
                  letterSpacing: "2px",
                }}
              >
                SEND A MESSAGE
              </h2>

              <Form>
                <Form.Group className="mb-4">
                  <Form.Control
                    type="text"
                    placeholder="Your Name"
                    style={{
                      border: "none",
                      borderBottom: "1px solid #000",
                      borderRadius: 0,
                      padding: "15px 5px",
                    }}
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Control
                    type="email"
                    placeholder="Your Email"
                    style={{
                      border: "none",
                      borderBottom: "1px solid #000",
                      borderRadius: 0,
                      padding: "15px 5px",
                    }}
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Control
                    as="textarea"
                    rows={5}
                    placeholder="Your Message"
                    style={{
                      border: "1px solid #000",
                      borderRadius: 0,
                    }}
                  />
                </Form.Group>

                <Button
                  type="submit"
                  style={{
                    backgroundColor: "#000",
                    border: "none",
                    padding: "12px 40px",
                    letterSpacing: "2px",
                  }}
                >
                  SEND
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Contact;
