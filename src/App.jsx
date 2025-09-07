import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard'; 
import Home from './components/Home';
import ProfileEditor from './components/ProfileEditor';
import MyExams from './components/MyExams';
import MyScores from './components/MyScores';

const App = () => {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/dashboard" element={<Dashboard />} >
            <Route index element={<Home />} /> 
            <Route path="profile" element={<ProfileEditor />} />
            <Route path="myscores" element={<MyScores />} />
            <Route path="myexams" element={<MyExams />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
};

export default App;