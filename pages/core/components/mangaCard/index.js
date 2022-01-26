import React from 'react';
import { Card, Button } from 'react-bootstrap';
import Link from 'next/link';
import styles from './index.module.css';

const MangaCard = ({ id, title, cover, path }) => {
  return (
    <Link href={`/${encodeURIComponent(path)}`}>
      <a>
        <Card bg="light" className={styles.card__manga}>
          <Card.Img src={cover.url} height="auto" />
          <Card.Body className="p-0">
            <Button variant="dark" className={`w-100 ${styles.button_manga_card}`}>
              {title}
            </Button>
          </Card.Body>
        </Card>
      </a>
    </Link>
  );
};

export default MangaCard;
