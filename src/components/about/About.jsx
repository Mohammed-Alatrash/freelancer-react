import { Container, Row, Col, Button } from 'react-bootstrap';
import styles from './about.module.css';

function About() {
  return (
    <section id="about" className={styles.about}>
      <Container>
        <h2 className="section-title">About</h2>
        <div className="divider"><span className="divider-icon" /></div>
        <Row className="lead">
          <Col lg={{ span: 4, offset: 2 }}>
            <p>Freelancer is a free bootstrap theme created by Start Bootstrap. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
          </Col>
          <Col lg={4}>
            <p>You can create your own custom avatar for the masthead, change the icon in the dividers, and add your email address to the contact form to make it fully functional!</p>
          </Col>
        </Row>
        <div className="text-center mt-4">
          <Button variant="outline-light" size="lg" href="https://startbootstrap.com/theme/freelancer">Free Download!</Button>
        </div>
      </Container>
    </section>
  );
}

export default About;
