import { Container, Row, Col } from 'react-bootstrap';
import cabin from '../../assets/portfolio/cabin.png';
import cake from '../../assets/portfolio/cake.png';
import circus from '../../assets/portfolio/circus.png';
import game from '../../assets/portfolio/game.png';
import safe from '../../assets/portfolio/safe.png';
import submarine from '../../assets/portfolio/submarine.png';
import styles from './portfolio.module.css';

const items = [
  { name: 'Log Cabin', img: cabin },
  { name: 'Tasty Cake', img: cake },
  { name: 'Circus Tent', img: circus },
  { name: 'Controller', img: game },
  { name: 'Locked Safe', img: safe },
  { name: 'Submarine', img: submarine },
];

function Portfolio() {
  return (
    <section id="portfolio" className="py-5">
      <Container>
        <h2 className="section-title mt-4">Portfolio</h2>
        <div className="divider"><span className="divider-icon" /></div>
        <Row className="g-4">
          {items.map((item) => (
            <Col key={item.name} md={6} lg={4}>
              <div className={styles.item}>
                <img src={item.img} alt={item.name} className="img-fluid" />
                <div className={styles.overlay} aria-hidden="true">+</div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Portfolio;
