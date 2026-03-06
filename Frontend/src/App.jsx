import { router } from './app.routes.jsx'
import { RouterProvider } from 'react-router'
import "./features/shared/styles/global.scss"
import { AuthContextProvider } from './features/auth/auth.context.jsx'
import { SongContextProvider } from './features/Home/song.context.jsx'

function App() {


  return (
    <AuthContextProvider>
      <SongContextProvider>
        <RouterProvider router={router} />
      </SongContextProvider>
    </AuthContextProvider>
  )
}

export default App
