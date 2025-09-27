import React from 'react';
import './App.css';
import ChatScreen from './components/ChatScreen';

function App() {
  return (
    <div className='App'>
      <div className='iphone-container'>
        <div className='iphone-notch'></div>
        <div className='iphone-screen'>
          <ChatScreen />
        </div>
        <div className='iphone-home-indicator'></div>
      </div>
    </div>
  );
}

export default App;
