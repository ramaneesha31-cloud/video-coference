import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Login from './components/Login';
import Chat from './components/Chat';

export default function App(){
  const [token, setToken] = React.useState(null);
  const [user, setUser] = React.useState(null);

  if(!token) {
    return <Container className="py-5"><Login onAuth={(t,u)=>{ setToken(t); setUser(u); }} /></Container>;
  }

  return (
    <Container className="py-4">
      <Row>
        <Col>
          <h3>Welcome, {user.username}</h3>
          <Chat token={token} user={user} />
        </Col>
      </Row>
    </Container>
  );
}
