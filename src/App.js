import logo from './logo.svg';
import './App.css';
import { MovieList } from './components/movieList';
import { MovieInput } from './components/movieInput';
function App() {
  return (
    <div className="App">
      <MovieInput />
      <MovieList />
    </div>
  );
}

export default App;
