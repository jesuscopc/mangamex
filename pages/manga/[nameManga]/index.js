/* eslint-disable react/display-name */
import Link from 'next/link';
import Image from 'next/image';
import { Col, Container, Row, ListGroup } from 'react-bootstrap';
import { getMangaByPath } from '../../../lib/api';
import styles from './index.module.css';
import Star from '../../core/components/star';

const Detail = ({ detailManga }) => {
  return (
    <Container>
      <Row>
        <Col lg={12} xs={12} className="p-2 d-flex justify-content-center">
          <h3>{detailManga.title}</h3>
        </Col>
        <Col lg={3} md={6} xs={12} className="d-flex justify-content-center">
          <Image alt="logo" src={detailManga.cover.url} width={250} height={350} />
        </Col>
        <Col lg={8} md={6}>
          <ol className="p-0 mt-1">
            <dl className="d-flex mb-0">
              <dt>Estado:</dt>
              <dd className="ms-3">
                <span key="dd01" className={`badge bg-${detailManga.state}`}>
                  {detailManga.stateText}
                </span>
              </dd>
            </dl>
            <dl className="d-flex mb-0">
              <dt>Autor(es):</dt>
              <dd className="ms-3">{detailManga.authors}</dd>
            </dl>
            <dl className="d-flex mb-0">
              <dt>Rating:</dt>
              <dd className="ms-3">
                {Array.from(Array(detailManga.rating), e => (
                  <Star key={e} />
                ))}
              </dd>
            </dl>
            <p className={`d-flex ${styles.text}`}>{detailManga.resume}</p>
          </ol>
        </Col>
      </Row>
      <Row className="mt-4">
        <Col lg={12}>
          <ListGroup>
            {detailManga.chapters &&
              detailManga.chapters.map(({ numChapter, name }) => (
                <Link
                  key={`chapter${numChapter}`}
                  href={`${detailManga.path}/${numChapter}/0`}
                  passHref
                >
                  <ListGroup.Item
                    action
                    className={`${styles.chapter}`}
                  >{`Capitulo: ${numChapter} ${name}`}</ListGroup.Item>
                </Link>
              ))}
          </ListGroup>
        </Col>
      </Row>
    </Container>
  );
};

export const getStaticPaths = async () => {
  return {
    paths: [],
    fallback: 'blocking'
  };
};

export async function getStaticProps(context) {
  const pid = context.params.nameManga;
  const detailManga = (await getMangaByPath(pid, false)) || [];
  return {
    props: { detailManga }
  };
}

export default Detail;
