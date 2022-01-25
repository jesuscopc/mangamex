import { useRouter } from 'next/router';
import Link from 'next/link';
import Image from 'next/image';
import { Col, Container, Row, ListGroup } from 'react-bootstrap';
import styles from './index.module.css';

const Detail = () => {
  const { nameManga } = useRouter().query;
  // console.log(nameManga);
  const detailManga = {
    title: 'Naruto',
    status: 'success',
    statusText: 'En Progreso',
    autores: ['Masashi Kishimoto'],
    rating: 5,
    cover: 'https://leomangas.net/uploads/manga/naruto/cover/cover_250x350.jpg',
    resume:
      'Naruto Uzumaki es un ninja adolescente que tiene encerrado en su interior al Zorro de Nueve Colas. Doce años antes del inicio de la serie, este demonio atacó a la Aldea Oculta de la Hoja, matando a muchas personas. Como consecuencia, el líder de la aldea (el Cuarto Hokage) sacrificó su vida utilizando el Shiki Fujin para sellarlo dentro de Naruto cuando era un recién nacido, con lo que esperaba detener la masacre.',
    chapters: [
      '0001',
      '0002',
      '0003',
      '0004',
      '0005',
      '0006',
      '0007',
      '0008',
      '0009',
      '0010',
      '0011'
    ]
  };
  return (
    <Container>
      <Row>
        <Col lg={12} xs={12} className="p-2 d-flex justify-content-center">
          {detailManga.title}
        </Col>
        <Col lg={3} md={6} xs={12} className="d-flex justify-content-center">
          <Image alt="logo" src={detailManga.cover} width={250} height={350} />
        </Col>
        <Col lg={8} md={6}>
          <ol>
            <dl className="d-flex mb-0">
              <dt>Estado:</dt>
              <dd className="ms-3">
                <span className={`badge bg-${detailManga.status}`}>{detailManga.statusText}</span>
              </dd>
            </dl>
            <dl className="d-flex mb-0">
              <dt>Autor(es):</dt>
              <dd className="ms-3">{detailManga.autores.toString()}</dd>
            </dl>
            <dl className="d-flex mb-0">
              <dt>Rating:</dt>
              <dd className="ms-3">{detailManga.rating} stars</dd>
            </dl>
            <p className={`d-flex ${styles.text}`}>{detailManga.resume}</p>
          </ol>
        </Col>
      </Row>
      <Row className="mt-4">
        <Col lg={12}>
          <ListGroup>
            {detailManga.chapters.map(chapter => (
              <Link
                key={`chapter${chapter}`}
                href={`${nameManga}/${encodeURIComponent(chapter)}/1`}
                passHref
              >
                <ListGroup.Item
                  action
                  className={styles.chapter}
                >{`Capitulo: ${chapter}`}</ListGroup.Item>
              </Link>
            ))}
          </ListGroup>
        </Col>
      </Row>
    </Container>
  );
};

export default Detail;
