import { useEffect, useState } from 'react';
import { Button, Container, Form, Nav, Input } from 'react-bootstrap';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import * as styles from './index.module.css';

const Header = () => {
  const router = useRouter();
  const [inputValue, setINputValue] = useState('');
  const [switchChecked, setSwitchChecked] = useState(false);

  useEffect(() => {
    const darkMode = JSON.parse(window.localStorage.getItem('darkMode')) || false;
    changeTheme(darkMode);
  }, []);

  const handleChange = e => {
    setINputValue(e.target.value);
  };

  const changeTheme = mode => {
    setSwitchChecked(mode);
    window.localStorage.setItem('darkMode', mode);
    if (mode) {
      document.body.classList.add('darkMode');
    } else {
      document.body.classList.remove('darkMode');
    }
  };

  const handleSubmit = e => {
    e.preventDefault();
    router.push(`/search/${inputValue}`);
  };
  return (
    <header className="bg-dark text-white">
      <Container fluid>
        <div className="d-flex flex-wrap align-items-center justify-content-center">
          <Nav>
            <Nav.Item>
              <Link href={'/'} passHref>
                <Nav.Link className={styles.navLink}>
                  <Image alt="logo" src="/mangamex-logos_white.png" width={100} height={100} />
                </Nav.Link>
              </Link>
            </Nav.Item>
            <Nav.Item className={styles.homeLink}>
              <Link href={'/'} passHref>
                <Button variant="light" className="d-flex">
                  <Image alt="search" src="/home.svg" width={20} height={20} />
                  <span className={styles.textIcon}>Inicio</span>
                </Button>
              </Link>
            </Nav.Item>
            <Nav.Item className={styles.homeLink}>
              <Link href={'/library'} passHref>
                <Button variant="light" className="d-flex">
                  <Image alt="library" src="/library.svg" width={20} height={20} />
                  <span className={styles.textIcon}>Biblioteca</span>
                </Button>
              </Link>
            </Nav.Item>
          </Nav>
          <Form className={`form-switch d-flex ${styles.switch}`}>
            <Form.Check
              className={styles.checkSize}
              onChange={e => changeTheme(e.target.checked)}
              checked={switchChecked}
            />
          </Form>
          <Form className="d-flex m-2 col-lg-8" onSubmit={handleSubmit}>
            <Form.Control
              type="search"
              placeholder="Buscar..."
              aria-label="Buscar"
              className={styles.input}
              onChange={handleChange}
            />
            <Button variant="info" type="submit">
              <Image alt="search" src="/search.svg" width={20} height={20} />
            </Button>
          </Form>
        </div>
      </Container>
    </header>
  );
};

export default Header;
