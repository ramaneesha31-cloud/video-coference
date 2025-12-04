import React from 'react';
import io from 'socket.io-client';
import { Card, Form, Button, ListGroup } from 'react-bootstrap';
import axios from 'axios';

export default function Chat({ token, user }){
  const [socket, setSocket] = React.useState(null);
  const [room, setRoom] = React.useState('global');
  const [message, setMessage] = React.useState('');
  const [messages, setMessages] = React.useState([]);

  React.useEffect(()=> {
    const s = io('http://localhost:5000', { transports: ['websocket'] });
    setSocket(s);

    s.on('connect', ()=> console.log('connected', s.id));
    s.on('receiveMessage', (data) => {
      setMessages(prev => [...prev, data]);
    });
    s.on('systemMessage', (m)=> setMessages(prev => [...prev, { system: true, text: m.text }]));
    return ()=> s.disconnect();
  }, []);

  const join = () => {
    if(socket) socket.emit('joinRoom', room);
  };

  const send = () => {
    if(!message) return;
    const payload = { room, message, user: { id: user.id || user._id, username: user.username } };
    socket.emit('sendMessage', payload);
    setMessage('');
  };

  return (
    <Card>
      <Card.Body>
        <h5>Chat</h5>
        <div className="mb-2">
          <Form.Control value={room} onChange={e=>setRoom(e.target.value)} placeholder="room" className="mb-2" />
          <Button onClick={join}>Join Room</Button>
        </div>

        <ListGroup style={{ maxHeight: 300, overflowY: 'auto' }} className="mb-2">
          {messages.map((m,i)=> (
            <ListGroup.Item key={i}>
              {m.system ? <em>{m.text}</em> : <strong>{m.user?.username || 'Anon'}:</strong>} {m.message || m.text}
            </ListGroup.Item>
          ))}
        </ListGroup>

        <Form.Control value={message} onChange={e=>setMessage(e.target.value)} placeholder="Type a message..." />
        <div className="mt-2">
          <Button onClick={send}>Send</Button>
        </div>
      </Card.Body>
    </Card>
  );
}
