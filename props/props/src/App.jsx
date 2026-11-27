import './App.css';
import { Home } from './component/Home';

function App() {
  const thala = "Thala";

  return (
    <div>
      <h1>Hello</h1>
      <Home name={thala} />
    </div>
  );
}

export default App;
