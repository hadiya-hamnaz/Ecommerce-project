import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function About() {
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        minHeight: "100vh",
        color: "#000",
      }}
    >
      {/* Hero Section */}
      <div
        style={{
          backgroundColor: "#000",
          color: "#fff",
          padding: "100px 0",
        }}
      >
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h1
                style={{
                  fontSize: "4rem",
                  fontWeight: "300",
                  letterSpacing: "4px",
                  textTransform: "uppercase",
                }}
              >
                About Us
              </h1>

              <div
                style={{
                  width: "80px",
                  height: "2px",
                  backgroundColor: "#fff",
                  margin: "25px 0",
                }}
              />

              <p
                style={{
                  fontSize: "1.1rem",
                  lineHeight: "1.9",
                  color: "#d9d9d9",
                }}
              >
                We believe beauty is confidence. Our carefully curated collection
                of luxury skincare and makeup products helps you express your
                style with elegance and sophistication.
              </p>
            </Col>

            <Col md={6}>
              <img
                src="https://i.pinimg.com/736x/ab/56/ab/ab56abe598b4370b38173526144c1439.jpg"
                alt="Luxury Lip Gloss"
                className="img-fluid shadow-lg"
                style={{
                  borderRadius: "10px",
                  filter: "grayscale(0%)",
                }}
              />
            </Col>
          </Row>
        </Container>
      </div>

      {/* Story Section */}
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={8} className="text-center">
            <h2
              style={{
                fontWeight: "300",
                letterSpacing: "3px",
                textTransform: "uppercase",
                marginBottom: "30px",
              }}
            >
              Our Story
            </h2>

            <p
              style={{
                color: "#555",
                lineHeight: "2",
                fontSize: "1.05rem",
              }}
            >
              Founded with a passion for luxury beauty, we bring together
              premium-quality products that inspire confidence and celebrate
              individuality. Every product is selected to meet the highest
              standards of quality and elegance.
            </p>
          </Col>
        </Row>
      </Container>

      {/* Features */}
      <Container className="pb-5">
        <Row className="g-4">
          <Col md={4}>
            <div
              style={{
                border: "1px solid #000",
                padding: "40px 20px",
                textAlign: "center",
                height: "100%",
              }}
            >
              <h3>Quality</h3>
              <p className="text-muted">
                Carefully selected premium beauty products.
              </p>
            </div>
          </Col>

          <Col md={4}>
            <div
              style={{
                border: "1px solid #000",
                padding: "40px 20px",
                textAlign: "center",
                height: "100%",
              }}
            >
              <h3>Elegance</h3>
              <p className="text-muted">
                Timeless beauty inspired by luxury fashion.
              </p>
            </div>
          </Col>

          <Col md={4}>
            <div
              style={{
                border: "1px solid #000",
                padding: "40px 20px",
                textAlign: "center",
                height: "100%",
              }}
            >
              <h3>Confidence</h3>
              <p className="text-muted">
                Products designed to make you feel your best.
              </p>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Footer Quote */}
      <div
        style={{
          backgroundColor: "#000",
          color: "#fff",
          textAlign: "center",
          padding: "80px 20px",
        }}
      >
        <h2
          style={{
            fontWeight: "300",
            letterSpacing: "2px",
          }}
        >
          BEAUTY IS POWER.
        </h2>

        <p
          style={{
            color: "#ccc",
            marginTop: "15px",
          }}
        >
          Confidence begins with self-care.
        </p>
      </div>
    </div>
  );
}

export default About;