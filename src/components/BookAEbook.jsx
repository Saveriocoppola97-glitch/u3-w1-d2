import { Component } from "react";
import { Container, Row, Col, Button, Form } from "react-bootstrap";

class BookAEbook extends Component {
  state = {
    reservation: {
      name: "",
      phone: "",
      title: "",
    },
  };
  render() {
    return (
      <Container className="my-3">
        <Row className="d-flex justify-content-center">
          <Col xs={12} lg={6}>
            <Form
              onSubmit={async (e) => {
                e.preventDefault();

                fetch(
                  "https://striveschool-api.herokuapp.com/api/reservation",
                  {
                    method: "POST",
                    body: JSON.stringify(this.state.reservation),
                    headers: {
                      "Content-Type": "application/json",
                    },
                  },
                )
                  .then((response) => {
                    if (response.ok) {
                      alert("PRENOTAZIONE SALVATA!");
                      this.setState({
                        reservation: {
                          name: "",
                          phone: "",
                          title: "",
                        },
                      });
                    } else {
                      throw new Error(
                        "Errore nella prenotazione",
                        response.status,
                      );
                    }
                  })
                  .catch((err) => {
                    console.log("prenotazione non salvata", err);
                  });
              }}
            >
              <Form.Group className="mb-3">
                <Form.Label htmlFor="name">Cognome e Nome</Form.Label>
                <Form.Control
                  id="name"
                  type="text"
                  placeholder="Rossi Marco"
                  value={this.state.reservation.name}
                  onChange={(e) => {
                    e.target.value;
                    this.setState({
                      reservation: {
                        ...this.state.reservation,
                        name: e.target.value,
                      },
                    });
                  }}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label htmlFor="phone">Numero</Form.Label>
                <Form.Control
                  id="phone"
                  type="tel"
                  placeholder="+39"
                  value={this.state.reservation.phone}
                  onChange={(e) => {
                    e.target.value;
                    this.setState({
                      reservation: {
                        ...this.state.reservation,
                        phone: e.target.value,
                      },
                    });
                  }}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label htmlFor="title">Titolo Libro</Form.Label>
                <Form.Control
                  id="title"
                  type="text"
                  placeholder="libro"
                  value={this.state.reservation.title}
                  onChange={(e) => {
                    e.target.value;
                    this.setState({
                      reservation: {
                        ...this.state.reservation,
                        title: e.target.value,
                      },
                    });
                  }}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Check type="checkbox" label="Conferma dati" />
              </Form.Group>
              <Button id="check" variant="warning" type="submit">
                Invia
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
    );
  }
}
export default BookAEbook;
