import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './Redux/store.ts'
import { RepoStatusProvider } from './Context/isRepoSelected.tsx'


createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <RepoStatusProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </RepoStatusProvider>
  </Provider>,
)
