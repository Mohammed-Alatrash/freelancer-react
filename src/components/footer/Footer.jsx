import { Container, Row, Col, Button } from 'react-bootstrap';
import styles from './footer.module.css';

const social = ['Facebook', 'Twitter', 'LinkedIn', 'Dribbble'];

function Footer() {
  return (
    <footer className={styles.footer}>
      <Container className="py-5">
        <Row className="gy-4">
          <Col lg={4}>
            <h3 className="h4 text-uppercase">Location</h3>
            <p className="lead mb-0">2215 John Daniel Drive<br />Clark, MO 65243</p>
          </Col>
          <Col lg={4}>
            <h3 className="h4 text-uppercase">Around the Web</h3>
            {social.map((s) => (
              <Button key={s} href="#" variant="outline-light" aria-label={s} className={`${styles.round} me-2`}>{s[0]}</Button>
            ))}
          </Col>
          <Col lg={4}>
            <h3 className="h4 text-uppercase">About Freelancer</h3>
            <p className="lead mb-0">Freelance is a free to use, MIT licensed Bootstrap theme created by Start Bootstrap.</p>
          </Col>
        </Row>
      </Container>
      <div className={styles.copy}>
        <small>Copyright &copy; Your Website {new Date().getFullYear()}</small>
      </div>
    </footer>
  );
}

export default Footer;
