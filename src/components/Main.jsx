import Books from "../data/scifi.json";
import { Container, Row, Col, Button } from "react-bootstrap";
import Card from "react-bootstrap/Card";

const Main = function () {
  return (
    <Container>
      <Row className="g-3">
        {/* ----------------------------TITOLO CON UI MODERNA-------------------------- */}
        <div
          className="text-center"
          style={{
            background:
              "radial-gradient(circle at top, #1f1f1faf 0%, #0f0f0ff1 100%)",
            borderRadius: "20px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-30px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "300px",
              height: "300px",
              background: "#ffce09",
              filter: "blur(120px)",
              opacity: 0.25,
            }}
          />
          {/* -------------------FINE TITOLO CON UI MODERNA ---------------------------*/}
          <h1 className="fw-bold display-3 text-light mb-3 position-relative">
            Compra il tuo <span className="text-warning">E-Book</span>
          </h1>
          <p className="text-light fs-5">
            Scopri mondi futuristici, avventure e storie selezionate per te
          </p>
        </div>
        {Books.slice(0, 32).map((book) => {
          return (
            <Col
              className="my-4"
              sm={{ span: 8, offset: 2 }}
              md={{ span: 6, offset: 0 }}
              lg={{ span: 4, offset: 0 }}
              xl={{ span: 3, offset: 0 }}
              key={book.asin}
            >
              <Card className="h-100">
                <Card.Img
                  variant="top"
                  src={book.img}
                  style={{ height: "450px" }}
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="flex-grow-1">{book.title}</Card.Title>
                  <Card.Text>
                    {book.category} - ${book.price}
                  </Card.Text>
                  <Button variant="warning">Aggiungi al carrello</Button>
                </Card.Body>
              </Card>
              {/*------------------- END CARD--------------------- */}
            </Col>
          );
        })}
      </Row>
    </Container>
  );
};
export default Main;
