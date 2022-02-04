import React from 'react';
import { Container, Row, Col, Card, ListGroup, ListGroupItem } from 'react-bootstrap';
import { getAllMangasForHome } from 'lib/api';
import MangaCard from 'core/components/mangaCard';

const Library = ({ allMangas }) => {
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
            <Card.Img variant="top" src="holder.js/100px180?text=Image cap" />
            <Card.Body>
              <Card.Title>Card Title</Card.Title>
              <Card.Text>
                Some quick example text to build on the card title and make up the bulk of the
                card's content.
              </Card.Text>
            </Card.Body>
            <ListGroup className="list-group-flush">
              <ListGroupItem>Cras justo odio</ListGroupItem>
              <ListGroupItem>Dapibus ac facilisis in</ListGroupItem>
              <ListGroupItem>Vestibulum at eros</ListGroupItem>
            </ListGroup>
            <Card.Body>
              <Card.Link href="#">Card Link</Card.Link>
              <Card.Link href="#">Another Link</Card.Link>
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
