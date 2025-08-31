import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { WeatherProvider } from './contexts/WeatherContext';
import Home from './pages/Home';
import Favorites from './pages/Favorites';
import Layout from './components/Layout';
import Background from './components/Background';
import './index.css';

function App() {
  return (
    <WeatherProvider>
      <Background/>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path = "/favorites" element={<Favorites/>}></Route>
          </Routes>
        </Layout>
    </WeatherProvider>
  )
}



export default App;