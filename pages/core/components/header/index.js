import { Button, Container, Form, Nav } from 'react-bootstrap';
import Image from 'next/image';
import Link from 'next/link';
import * as styles from './index.module.css';

const Header = () => {
  return (
    <header className="bg-dark text-white">
      <Container>
        <div className="d-flex flex-wrap align-items-center justify-content-center">
          <Nav>
            <Nav.Item>
              <Link href={'/'} passHref>
                <Nav.Link>
                  <Image alt="logo" src="/mangamex-logos_white.png" width={100} height={100} />
                </Nav.Link>
              </Link>
            </Nav.Item>
          </Nav>
          <Form className="d-flex m-2 col-lg-10">
            <Form.Control
              type="search"
              placeholder="Buscar..."
              aria-label="Buscar"
              className={styles.input}
            />
            <Button variant="primary" type="submit">
              Buscar
            </Button>
          </Form>
        </div>
      </Container>
    </header>
  );
};

export default Header;
