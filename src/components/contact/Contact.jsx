import { Container, Row, Col, Form, FloatingLabel, Button } from 'react-bootstrap';
import styles from './contact.module.css';

function Contact() {
  // UI only: browser validation runs, nothing is sent anywhere
  const handleSubmit = (e) => e.preventDefault();

  return (
    <section id="contact" className="py-5">
      <Container>
        <h2 className="section-title mt-4">Contact Me</h2>
        <div className="divider"><span className="divider-icon" /></div>
        <Row className="justify-content-center">
          <Col lg={8} xl={7}>
            <Form onSubmit={handleSubmit}>
              <FloatingLabel controlId="name" label="Full name" className="mb-3">
                <Form.Control type="text" placeholder="Full name" required />
              </FloatingLabel>
              <FloatingLabel controlId="email" label="Email address" className="mb-3">
                <Form.Control type="email" placeholder="Email address" required />
              </FloatingLabel>
              <FloatingLabel controlId="phone" label="Phone number" className="mb-3">
                <Form.Control type="tel" placeholder="Phone number" required />
              </FloatingLabel>
              <FloatingLabel controlId="message" label="Message" className="mb-3">
                <Form.Control as="textarea" placeholder="Message" style={{ height: '10rem' }} required />
              </FloatingLabel>
              <Button type="submit" size="lg" className={styles.send}>Send</Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Contact;
