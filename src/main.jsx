import { BrowserRouter } from 'react-router-dom'
import ReactDOM from 'react-dom/client'
import React from 'react'
import App from './App'
import './index.css'
import { WatchlistProvider } from './context/WatchlistContext'



//browseRouter chnages UI so no reload needed for dif page
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <WatchlistProvider>
      <App />
    </WatchlistProvider>
    </BrowserRouter>
  </React.StrictMode>
)