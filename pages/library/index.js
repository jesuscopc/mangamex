import React from 'react';
import { Container, Row, Col, Card, ListGroup, ListGroupItem } from 'react-bootstrap';
import { getAllMangasForHome } from 'lib/api';
import MangaCard from 'core/components/mangaCard';

const Library = ({ allMangas }) => {
  function generateAlphabet(capital = false) {
    return [...Array(26)].map((_, i) => String.fromCharCode(i + (capital ? 65 : 97)).toUpperCase());
  }
  return (
    <Container className="p-3">
      <Row>
        <Col lg={9} xs={12} className="order-2 order-sm-2 order-lg-first">
          <Row>
            {allMangas.map(manga => (
              <Col lg={3} sm={4} md={3} xs={6} key={manga.id} className="p-2">
                <MangaCard title={manga.title} cover={manga.cover.url} path={manga.path} />
              </Col>
            ))}
          </Row>
        </Col>
        <Col lg={3} xs={12} className="order-1 order-sm-1 order-lg-last">
          <Card style={{ width: '18rem' }}>
            <Card.Body>
              <Card.Title>Buscar por letra</Card.Title>
              <Card.Link key="#" href="#">
                #
              </Card.Link>
              {generateAlphabet().map(letter => (
                <Card.Link key={letter} href="#">
                  {letter}
                </Card.Link>
              ))}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export async function getStaticProps({ preview = false }) {
  const allMangas = (await getAllMangasForHome(preview)) || [];
  return {
    props: { allMangas }
  };
}

export default Library;
