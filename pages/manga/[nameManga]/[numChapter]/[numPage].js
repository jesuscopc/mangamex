import { useRouter } from 'next/router';
import Image from 'next/image';
import Link from 'next/link';
import { Col, Container, Row, Button } from 'react-bootstrap';
import Loader from '../../../core/components/loader';
import styles from './index.module.css';
import { useState } from 'react';
import { getChaptersByPath } from '../../../../lib/api';

const NumPage = ({ detailManga }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  const handleRedirectChapter = e => {
    router.push(`/manga/${nameManga}/${e.target.value}/1`);
  };

  const handleRedirectPage = e => {
    let nextUrl = `/manga/${nameManga}/${numChapter}/${e.target.value}`;
    if (e.target.value < 1) {
      nextUrl = `/manga/${nameManga}`;
    }
    router.push(nextUrl);
  };

  const chapterPage = currentPage => {
    let nextUrl = `/manga/${nameManga}/${numChapter}/${currentPage}`;
    if (currentPage < 1 || currentPage > detailManga.chapters[numChapter - 1].pages) {
      nextUrl = `/manga/${nameManga}`;
    }
    return nextUrl;
  };
  const { nameManga, numChapter, numPage } = useRouter().query;

  const nextPrevLinks = () => {
    return (
      <Row className="d-flex justify-content-center text-center mt-3 mb-3">
        <Col xs lg={6}>
          <Link href={chapterPage(Number(numPage) - 1)} passHref>
            <Button className="w-100" variant="warning">{`<-- Anterior`}</Button>
          </Link>
        </Col>
        <Col xs lg={6}>
          <Link href={chapterPage(Number(numPage) + 1)} passHref>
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
            <select
              className="form-select"
              id="floatingChapters"
              aria-label="select chapters"
              onChange={handleRedirectChapter}
            >
              {detailManga.chapters.map(({ num, name }) => (
                <option key={num} value={num} selected={num == numChapter}>
                  {`${num} - ${name}`}
                </option>
              ))}
            </select>
            <label htmlFor="floatingChapters">Capitulos</label>
          </div>
        </Col>
        <Col lg={6} xs={6}>
          <div className="form-floating">
            <select
              className="form-select"
              id="FloatingPage"
              aria-label="select chapters"
              onChange={handleRedirectPage}
            >
              {Array.from(Array(detailManga.chapters[numChapter - 1].pages), (e, idPage) => (
                <option key={idPage} value={idPage + 1} selected={idPage + 1 == numPage}>
                  {idPage + 1}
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

export async function getStaticProps(context) {
  const detailManga = (await getChaptersByPath(context.params.nameManga)) || [];
  return {
    props: { detailManga }
  };
}

export const getStaticPaths = async () => {
  return {
    paths: [],
    fallback: 'blocking'
  };
};

export default NumPage;
