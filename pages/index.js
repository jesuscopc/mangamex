import { Container, Row, Col } from 'react-bootstrap';
import MangaCard from './core/components/mangaCard';

export default function Home() {
  const allMangas = [
    {
      idManga: 1,
      path: 'naruto',
      title: 'Naruto',
      thumbnail: 'https://leomangas.net/uploads/manga/naruto/cover/cover_250x350.jpg'
    },
    {
      idManga: 2,
      path: 'bleach',
      title: 'Bleach',
      thumbnail: 'https://leomangas.net/uploads/manga/bleach/cover/cover_250x350.jpg'
    }
  ];
  return (
    <Container className="p-3">
      <Row>
        {allMangas.map(manga => (
          <Col key={manga.idManga} lg="2" sm="4" md="3" xs="6" className="p-2">
            <MangaCard {...manga} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}
