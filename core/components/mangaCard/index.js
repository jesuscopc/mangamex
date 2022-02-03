import React from 'react';
import { Card, Button } from 'react-bootstrap';
import Link from 'next/link';
import Image from 'next/image';
import styles from './index.module.css';

const MangaCard = ({ title, cover, path }) => {
  return (
    <Link href={`/manga/${path}`}>
      <a>
        <Card bg="light" className={styles.card__manga}>
          <Image alt="cover" src={cover} width={200} height={280} />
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
