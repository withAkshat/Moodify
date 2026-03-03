import { router } from './app.routes.jsx'
import FaceExpression from './features/expression/components/FaceExpression'
import { RouterProvider } from 'react-router'
import "./features/shared/styles/global.scss"
import { AuthContextProvider } from './features/auth/auth.context.jsx'

function App() {

  return (
    <AuthContextProvider>
      <RouterProvider router={router} />
    </AuthContextProvider>
  )
}

export default App
