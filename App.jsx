import './CSS/App.css';
import cars from './data.js';
import Table from './components/Table.jsx';

function App() {
  return (
    <div className="App">
      <Table data={cars} amountRows="10" usePagination={true} />

      <footer>
        Аленина Мария Алексеевна
      </footer>
    </div>
  );
}

export default App;
