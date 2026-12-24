import { render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  localStorage.clear();
  window.history.pushState({}, '', '/');
});

test('muestra el acceso al abrir la aplicacion', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Bienvenido' })).toBeInTheDocument();
  expect(screen.getByLabelText('Usuario')).toBeInTheDocument();
});

test('sin sesion, una ruta privada vuelve al acceso', () => {
  window.history.pushState({}, '', '/proyectos');
  render(<App />);
  expect(window.location.pathname).toBe('/login');
});
