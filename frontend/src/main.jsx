import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { Toaster } from 'react-hot-toast'
import store from './store/store.js'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#1F1F1F',
            color: '#FFFFFF',
            border: '1px solid #333333',
            borderRadius: '8px',
            fontSize: '14px',
          },
        }}
      />
    </Provider>
  </React.StrictMode>,
)
