import logo from './logo.svg';
import './App.css';
import FirstComponent from './components/FirstComponent';
import SecondComponent from './components/SecondComponent';
import Images from './components/Images';
import Hooks from './components/Hooks';
import List from './components/List';
import RenderCond from './components/RenderCond';

function App() {
  return (
    <div className="App">
      <h2>Iniciando</h2>
      <FirstComponent />
      <SecondComponent />
      <Images />
      <Hooks />
      <List />
      <RenderCond x={10} />
    </div>
  );
}

export default App;
