import { useRouter } from 'next/router';
import Image from 'next/image';
import Link from 'next/link';
import { Col, Container, Row, Button } from 'react-bootstrap';
import Loader from '../../../core/components/loader';
import styles from './index.module.css';
import { useState } from 'react';

const NumPage = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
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

  const nextPrevLinks = () => {
    return (
      <Row className="d-flex justify-content-center text-center mt-3 mb-3">
        <Col xs lg={6}>
          <Link href={`/manga/${nameManga}/${numChapter}/${Number(numPage) - 1}`} passHref>
            <Button className="w-100" variant="warning">{`<-- Anterior`}</Button>
          </Link>
        </Col>
        <Col xs lg={6}>
          <Link href={`/manga/${nameManga}/${numChapter}/${Number(numPage) + 1}`} passHref>
            <Button variant="success" className="w-100">{`Siguiente -->`}</Button>
          </Link>
        </Col>
      </Row>
    );
  };

  return (
    <Container className="p-3">
      {loading && <Loader />}
      <Row className="mb-2">
        <Col lg={6} xs={6}>
          <div className="form-floating">
            <select className="form-select" id="floatingChapters" aria-label="select chapters">
              {detailManga.chapters.map(chapter => (
                <option key={chapter} value={chapter}>
                  {chapter}
                </option>
              ))}
            </select>
            <label htmlFor="floatingChapters">Capitulos</label>
          </div>
        </Col>
        <Col lg={6} xs={6}>
          <div className="form-floating">
            <select className="form-select" id="FloatingPage" aria-label="select chapters">
              {Array.from(Array(detailManga.pages), (e, i) => (
                <option key={i} value="0">
                  {i + 1}
                </option>
              ))}
            </select>
            <label htmlFor="FloatingPage">Página</label>
          </div>
        </Col>
      </Row>
      <Link passHref href={`/manga/${nameManga}/${numChapter}/${Number(numPage) + 1}`}>
        <Image
          alt="reader"
          src={`https://mangamex.fra1.digitaloceanspaces.com/manga/${nameManga}/${numChapter}/${numPage}.jpg`}
          sizes="320 640 750"
          layout="responsive"
          color
          width={300}
          height={500}
          placeholder="blur"
          blurDataURL="/loader.gif"
          onLoadingComplete={() => setLoading(false)}
          className={styles.imagePointer}
        />
      </Link>
      {nextPrevLinks()}
    </Container>
  );
};

export default NumPage;
