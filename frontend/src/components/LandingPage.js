
import React from "react";
import { Container, Row, Col, Card, Button, Image } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <Container fluid className="vh-100 d-flex align-items-center justify-content-center bg-light">
      <Row className="w-100 justify-content-center">
        <Col md={8} lg={6} xl={5}>
          <Card className="shadow-lg rounded-4 p-4 text-center">
            <Card.Body>
              {/* Title */}
              <h1 className="fw-bold text-primary mb-2">Welcome to</h1>
              <h3 className="fw-semibold text-muted mb-4">Dashboard </h3>

              {/* Logo */}
              <div className="d-flex justify-content-center mb-4">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center shadow"
                  style={{
                    width: "120px",
                    height: "120px",
                    background: "linear-gradient(135deg, #667eea, #764ba2)",
                    padding: "10px",
                  }}
                >
                  <Image
                    src="https://imgs.search.brave.com/aQP3fLJv8taV9V8Nj-JloDm9pQfmpdUDP4tPjfOWzhM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMueW91cnN0b3J5/LmNvbS9jcy9pbWFn/ZXMvY29tcGFuaWVz/LzgwODE2NWRlZjQz/ZC1VbnRpdGxlZGRl/c2lnbjE1LTE2MjAy/ODQzNTQ1OTIucG5n/P2ZtPWF1dG8mYXI9/MToxJm1vZGU9Zmls/bCZmaWxsPXNvbGlk/JmZpbGwtY29sb3I9/ZmZmJmZvcm1hdD1h/dXRvJnc9Mzg0JnE9/NzU"
                    alt="Logo"
                    roundedCircle
                    fluid
                    style={{ background: "white", objectFit: "contain" }}
                  />
                </div>
              </div>

              {/* Subtitle */}
              <p className="fw-semibold mb-4 text-dark">
                Please choose your role to login
              </p>

              {/* Buttons */}
              <div className="d-grid gap-3">
                <Link to="/admin/login"  className="text-decoration-none">
                  <Button
                    variant="primary"
                    size="lg"
                    className="d-flex align-items-center justify-content-center gap-2 rounded-pill w-100"
                  >
                    Admin Login 
                  </Button>
                </Link>

                <Link to="/projecthead/login"  className="text-decoration-none">
                  <Button
                    variant="success"
                    size="lg"
                    className="d-flex align-items-center justify-content-center gap-2 rounded-pill w-100"
                  >
                    Project Head Login 
                  </Button>
                </Link>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
