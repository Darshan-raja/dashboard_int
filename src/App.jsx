// App.jsx
import './App.css';
import Sidebar from './layout/Sidebar/Sidebar';
import Content from './layout/Content/Content';
import { useState } from 'react';

function App() {
  const [activePage, setActivePage] = useState('dashboard'); // default page

  return (
    <div className='app'>
      <Sidebar setActivePage={setActivePage} activePage={activePage} />
      <Content activePage={activePage} />
    </div>
  );
}

export default App;
