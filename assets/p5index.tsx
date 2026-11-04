import { StrictMode } from 'react';
import { render } from 'react-dom';
import "./p5styles.css";
import ScrollToTop from '../utils/ScrollToTop';
import App from '../generators/P5/Persona5';

render(
  <StrictMode>
      <ScrollToTop />
      <App />
  </StrictMode>,
    document.getElementById('root')
);
