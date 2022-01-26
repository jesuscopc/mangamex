import { Container, Row, Col } from 'react-bootstrap';
import { useRouter } from 'next/router';
import { getAllMangasForHome } from '../lib/api';
import MangaCard from './core/components/mangaCard';

export default function Home({ allMangas }) {
  return (
    <Container className="p-3">
      <Row>
        {allMangas.map(manga => (
          <Col key={manga.id} lg="2" sm="4" md="3" xs="6" className="p-2">
            <MangaCard title={manga.title} cover={manga.cover.url} path={manga.path} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export async function getStaticProps({ preview = false }) {
  const allMangas = (await getAllMangasForHome(preview)) || [];
  return {
    props: { allMangas }
  };
}
