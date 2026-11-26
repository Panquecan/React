import { useState } from 'react';

export default function App() {
  const [contador, setContador] = useState(0);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Projeto React + Vite funcionando!</h1>
      <button onClick={() => setContador(contador + 1)}>
        Cliques: {contador}
      </button>
    </div>
  );
}
