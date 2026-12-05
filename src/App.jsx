import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Card from './components/Card.jsx';
import Lista from './components/Lista.jsx';
export default function App() {
  const conceitos = ['JSX', 'Componentes', 'Props', 'Listas'];
  return <><Header /><main><Card titulo="Aprendendo React" descricao="Componentes funcionais reutilizáveis." /><h2>Conceitos estudados</h2><Lista itens={conceitos} /></main><Footer /></>;
}
