import logo from './logo.svg';
import './App.css';
import FirstComponent from './components/FirstComponent';
import SecondComponent from './components/SecondComponent';
import Images from './components/Images';
import Hooks from './components/Hooks';

function App() {
  return (
    <div className="App">
      <h2>Iniciando</h2>
      <FirstComponent />
      <SecondComponent />
      <Images />
      <Hooks />
    </div>
  );
}

export default App;
