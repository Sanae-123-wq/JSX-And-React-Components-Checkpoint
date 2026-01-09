
import React from 'react';
import { Card, Container } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';


const firstName = "John";

function App() {
  return (
    <Container className="mt-5 d-flex flex-column align-items-center">
     
      <Card style={{ width: '22rem', padding: '20px', textAlign: 'center', boxShadow: '0 4px 8px rgba(0,0,0,0.2)' }}>
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

     
      <div className="mt-3 text-center">
        {firstName ? (
          <>
            <p>Hello, {firstName}!</p>
            <img 
              src="https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&w=100&q=80" 
              alt="Welcome" 
              className="mt-2 rounded-circle" 
            />
          </>
        ) : (
          <p>Hello, there!</p>
        )}
      </div>
    </Container>
  );
}

export default App;
