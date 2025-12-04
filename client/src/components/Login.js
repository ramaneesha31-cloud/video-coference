import React from 'react';
import axios from 'axios';
import { Form, Button, Card } from 'react-bootstrap';

export default function Login({ onAuth }){
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [username, setUsername] = React.useState('');
  const [mode, setMode] = React.useState('login'); // or register
  const [msg, setMsg] = React.useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const url = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const payload = mode === 'login' ? { email, password } : { username, email, password };
      const res = await axios.post(url, payload, { baseURL: 'http://localhost:5000' });
      onAuth(res.data.token, res.data.user);
    } catch(err) {
      console.error(err);
      setMsg(err?.response?.data?.message || 'Error');
    }
  };

  return (
    <Card style={{ maxWidth: 480, margin: '0 auto' }}>
      <Card.Body>
        <h4>{mode === 'login' ? 'Login' : 'Register'}</h4>
        <Form onSubmit={submit}>
          {mode === 'register' && (
            <Form.Group className="mb-2">
              <Form.Label>Username</Form.Label>
              <Form.Control value={username} onChange={e=>setUsername(e.target.value)} />
            </Form.Group>
          )}
          <Form.Group className="mb-2">
            <Form.Label>Email</Form.Label>
            <Form.Control value={email} onChange={e=>setEmail(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          </Form.Group>
          {msg && <div className="text-danger mb-2">{msg}</div>}
          <Button type="submit" className="me-2">{mode==='login' ? 'Login' : 'Register'}</Button>
          <Button variant="link" onClick={()=>setMode(mode==='login'?'register':'login')}>{mode==='login' ? 'Create account' : 'Have an account?'}</Button>
        </Form>
      </Card.Body>
    </Card>
  );
}
