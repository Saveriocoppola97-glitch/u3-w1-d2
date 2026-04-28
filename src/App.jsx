import "bootstrap/dist/css/bootstrap.min.css";
import CustomNavbar from "./components/CustomNavbar";
import Books from "./data/scifi.json";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";

function App() {
  return (
    <>
      <CustomNavbar />
      <Container>
        <Row className="g-3">
          {Books.slice(0, 32).map((book) => {
            return (
              <Col xs={2} md={6} lg={3} key={book.asin}>
                <Card className="h-100">
                  <Card.Img
                    variant="top"
                    src={book.img}
                    style={{ height: "450px" }}
                  />
                  <Card.Body className="d-flex flex-column">
                    <Card.Title className="flex-grow-1">
                      {book.title}
                    </Card.Title>
                    <Card.Text>
                      {book.category} - ${book.price}
                    </Card.Text>
                    <Button variant="primary">Aggiungi al carrello</Button>
                  </Card.Body>
                </Card>
              </Col>
            );
          })}
        </Row>
      </Container>
    </>
  );
}

export default App;
