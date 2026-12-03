import { useEffect, useState } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import styles from './header.module.css';

const links = ['Portfolio', 'About', 'Contact'];
const sectionIds = ['page-top', ...links.map((l) => l.toLowerCase())];

function Header() {
  const [active, setActive] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <Navbar expand="lg" fixed="top" data-bs-theme="dark" className={styles.nav}>
      <Container>
        <Navbar.Brand href="#page-top">Start Bootstrap</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto">
            {links.map((l) => {
              const id = l.toLowerCase();
              return (
                <Nav.Link key={l} href={`#${id}`} active={active === id}
                  className={`${styles.link} py-3 px-0 px-lg-3 mx-0 mx-lg-1 rounded`}>
                  {l}
                </Nav.Link>
              );
            })}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;