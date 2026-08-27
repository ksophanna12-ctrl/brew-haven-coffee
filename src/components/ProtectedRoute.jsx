import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Wrap any route element with <ProtectedRoute> to require login.
// Example:
//   <Route
//     path="/account"
//     element={
//       <ProtectedRoute>
//         <Account />
//       </ProtectedRoute>
//     }
//   />
function ProtectedRoute({ children }) {
  const { currentUser } = useAuth()

  if (!currentUser) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute
