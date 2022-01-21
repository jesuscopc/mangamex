import { Col, Container, Row } from 'react-bootstrap';
import MangaCard from '../core/components/mangaCard';

const Dashboard = () => {
  return (
    <Container className="p-3">
      <Row>
        <Col xs lg="2" sm="4" md="3" className="p-2">
          <MangaCard />
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
