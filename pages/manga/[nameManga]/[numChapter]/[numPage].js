import { useRouter } from 'next/router';
import Image from 'next/image';
import Link from 'next/link';
import { Col, Container, Row, Button } from 'react-bootstrap';
import Loader from 'core/components/loader';
import styles from './index.module.css';
import { useEffect, useState } from 'react';
import { getChaptersByPath } from 'lib/api';

const NumPage = ({ detailManga }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [currentChapter, setCurrentChapter] = useState({});
  const { nameManga, numChapter, numPage } = useRouter().query;

  useEffect(() => {
    detailManga.chapters.map(chapter => {
      if (chapter.numChapter === numChapter) {
        setCurrentChapter(chapter);
      }
    });
  }, [numChapter]);

  const handleRedirectChapter = e => {
    setLoading(true);
    router.push(`/manga/${nameManga}/${e.target.value}/0`);
  };

  const handleRedirectPage = e => {
    setLoading(true);
    let nextUrl = `/manga/${nameManga}/${numChapter}/${e.target.value}`;
    if (e.target.value < 1) {
      nextUrl = `/manga/${nameManga}`;
    }
    router.push(nextUrl);
  };

  const chapterPage = currentPage => {
    let nextUrl = `/manga/${nameManga}/${numChapter}/${currentPage}`;
    if (
      currentPage < 1 ||
      (currentPage >= detailManga.chapters && detailManga.chapters[numChapter - 1].pages.length)
    ) {
      nextUrl = `/manga/${nameManga}`;
    }
    return nextUrl;
  };

  const nextPrevLinks = () => {
    return (
      <Row className="d-flex justify-content-center text-center mt-3 mb-3">
        <Col xs lg={6}>
          <Link href={chapterPage(Number(numPage) - 1)} passHref>
            <Button
              className="w-100"
              variant="warning"
              onClick={() => setLoading(true)}
            >{`<-- Anterior`}</Button>
          </Link>
        </Col>
        <Col xs lg={6}>
          <Link href={chapterPage(Number(numPage) + 1)} passHref>
            <Button
              variant="success"
              className="w-100"
              onClick={() => setLoading(true)}
            >{`Siguiente -->`}</Button>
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
              {detailManga.chapters &&
                detailManga.chapters.map(chapter => (
                  <option
                    key={chapter.numChapter}
                    value={chapter.numChapter}
                    selected={chapter.numChapter == numChapter}
                  >
                    {`${chapter.numChapter} ${chapter.name}`}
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
              {currentChapter?.pages?.map(page => (
                <option key={page.numPage} value={page.numPage} selected={page.numPage == numPage}>
                  {page.numPage}
                </option>
              ))}
            </select>
            <label htmlFor="FloatingPage">Página</label>
          </div>
        </Col>
      </Row>
      <Row>
        <Col lg={{ offset: 1, span: 10 }}>
          <Link passHref href={`/manga/${nameManga}/${numChapter}/${Number(numPage) + 1}`}>
            <Image
              alt="reader"
              src={
                currentChapter.pages
                  ? currentChapter.pages[numPage].src
                  : 'https://pack-yak.intomanga.com/images/manga/One-Punch-Man/chapter/8/page/8/d7ac2c30-b86d-4de4-80a7-d94f2bf3ab63'
              }
              sizes="320 640 750"
              layout="responsive"
              color
              width={300}
              height={500}
              placeholder="blur"
              blurDataURL="/loader.gif"
              className={styles.imagePointer}
              onError={() => setLoading(false)}
              onLoad={() => setLoading(false)}
              onClick={() => setLoading(true)}
            />
          </Link>
        </Col>
      </Row>
      {nextPrevLinks()}
    </Container>
  );
};

export async function getStaticProps(context) {
  const detailManga =
    (await getChaptersByPath(
      context.params.nameManga,
      context.params.numChapter,
      context.preview
    )) || [];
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
