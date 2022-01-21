import React from 'react';
import { Card, Button } from 'react-bootstrap';
import styles from './index.module.css';

const MangaCard = () => {
  const goToManga = () => {
    alert('Manga readed');
  };
  return (
    <Card onClick={goToManga} bg="light" className={styles.card__manga}>
      <Card.Img
        src="https://leomangas.net/uploads/manga/dragon-ball-super/cover/cover_250x350.jpg"
        height="auto"
      />
      <Card.Body className="p-0">
        <Button variant="dark" className={`w-100 ${styles.button_manga_card}`}>
          Dragon Ball super
        </Button>
      </Card.Body>
    </Card>
  );
};

export default MangaCard;
