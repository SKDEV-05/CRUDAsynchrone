import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import store from './store/store.js'
import { Provider } from 'react-redux'
import Brain from './brain.jsx'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <Brain/>
  </Provider>
)
