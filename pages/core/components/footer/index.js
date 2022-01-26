import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Container, Nav } from 'react-bootstrap';

const Footer = () => {
  return (
    <Container>
      <footer className="d-flex flex-wrap justify-content-between align-items-center py-3 my-4 border-top">
        <p className="col-md-4 mb-0 text-muted">© 2022 MangaMex, Inc</p>
        <Link href="/" passHref>
          <Image alt="logo" src="/mangamex-logos_black.png" width={100} height={100} />
        </Link>
        <Nav>
          <Nav.Item>
            <Link href="/" passHref>
              <a className="nav-link px-2 text-muted">Inicio</a>
            </Link>
          </Nav.Item>
        </Nav>
      </footer>
    </Container>
  );
};

export default Footer;
