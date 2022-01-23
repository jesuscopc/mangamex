import React from 'react';
import { Card, Button } from 'react-bootstrap';
import Link from 'next/link';
import styles from './index.module.css';

const MangaCard = ({ thumbnail, title, idManga, path }) => {
  return (
    <Link href={`/${encodeURIComponent(path)}`}>
      <a>
        <Card bg="light" className={styles.card__manga}>
          <Card.Img src={thumbnail} height="auto" />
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
