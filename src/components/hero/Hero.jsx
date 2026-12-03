import { Container } from 'react-bootstrap';
import avatar from '../../assets/avataaars.svg';
import styles from './hero.module.css';

function Hero() {
  return (
    <section id="page-top" className={styles.hero}>
      <Container className="d-flex flex-column align-items-center">
        <img src={avatar} alt="Avatar" width="240" className="mb-4" />
        <h1 className={styles.title}>Start Bootstrap</h1>
        <div className="divider"><span className="divider-icon" /></div>
        <p className="lead mb-0">Graphic Artist - Web Designer - Illustrator</p>
      </Container>
    </section>
  );
}

export default Hero;
