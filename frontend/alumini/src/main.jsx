import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { store } from './store'
import { SocketProvider } from './context/SocketContext'
import { Toaster } from 'react-hot-toast'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <SocketProvider>
        <BrowserRouter>
          <App />
          <Toaster 
            position="top-right"
            toastOptions={{
              className: 'dark:bg-slate-900 dark:text-slate-100 dark:border dark:border-slate-800',
              duration: 3000,
              style: {
                borderRadius: '16px',
                fontSize: '13px',
                fontWeight: '600',
              }
            }}
          />
        </BrowserRouter>
      </SocketProvider>
    </Provider>
  </StrictMode>,
)
