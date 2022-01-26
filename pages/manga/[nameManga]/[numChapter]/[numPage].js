import { useRouter } from 'next/router';
import Image from 'next/image';
import Link from 'next/link';
import { Col, Container, Row, Button } from 'react-bootstrap';
import styles from './index.module.css';

const NumPage = () => {
  const router = useRouter();
  const redireccionaChapter = e => {
    const chapterSelected = e.target.value;
    router.push(`/${nameManga}/${chapterSelected}/1`);
  };
  const { nameManga, numChapter, numPage } = useRouter().query;
  const detailManga = {
    title: 'Naruto',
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
    ],
    pages: 54
  };

  const calculateNumPage = numPage => {
    if (Number(numPage) >= 10) {
      return `0${numPage}`;
    }
    return `00${numPage}`;
  };

  const nextPrevLinks = () => {
    return (
      <Row className="d-flex justify-content-center text-center mt-3 mb-3">
        <Col xs lg={6}>
          <Link href={`/${nameManga}/${numChapter}/${Number(numPage) - 1}`} passHref>
            <Button className="w-100" variant="warning">{`<-- Anterior`}</Button>
          </Link>
        </Col>
        <Col xs lg={6}>
          <Link href={`/${nameManga}/${numChapter}/${Number(numPage) + 1}`} passHref>
            <Button variant="success" className="w-100">{`Siguiente -->`}</Button>
          </Link>
        </Col>
      </Row>
    );
  };

  return (
    <Container className="p-3">
      <Row className="mb-2">
        <Col lg={6} xs={6}>
          <select
            className="form-select"
            aria-label="Default select example"
            onChange={redireccionaChapter}
          >
            <option value="0" disabled>
              Capítulos
            </option>
            {detailManga.chapters.map(chapter => (
              <option key={chapter} value={chapter}>
                {chapter}
              </option>
            ))}
          </select>
        </Col>
        <Col lg={6} xs={6}>
          <select className="form-select" aria-label="Default select example">
            <option value="0">Páginas</option>
            {Array.from(Array(detailManga.pages), (e, i) => (
              <option key={i} value="0">
                {i + 1}
              </option>
            ))}
          </select>
        </Col>
      </Row>
      <Link passHref href={`/manga/${nameManga}/${numChapter}/${Number(numPage) + 1}`}>
        <Image
          alt="reader"
          src={`https://www.leomangas.net/uploads/manga/${nameManga}/chapters/${numChapter}/${calculateNumPage(
            numPage
          )}.jpg`}
          sizes="320 640 750"
          layout="responsive"
          width={300}
          height={500}
          placeholder="blur"
          blurDataURL={`https://www.leomangas.net/uploads/manga/${nameManga}/chapters/${numChapter}/${calculateNumPage(
            numPage
          )}.jpg`}
          className={styles.imagePointer}
        />
      </Link>
      {nextPrevLinks()}
    </Container>
  );
};

export default NumPage;
