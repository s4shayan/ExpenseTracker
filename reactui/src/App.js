import logo from './logo.svg';
import './App.css';
import {Balance} from './balance';
import {BrowserRouter,Routes,Route,NavLink} from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <div className='App Container'>
        <h3>
          EXPENSE TRACKER WEBPAGE
        </h3>
        <nav className='navbar justify-content-center navbar-expand-sm bg-light navbar-dark'>
          <ul className='navbar-nav'>
            <li className='nav-item m-1'>
              <NavLink className='btn btn-light btn-outline-primary' to="/balance">
                Balance
              </NavLink>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/balance" element={<Balance/>}/>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
