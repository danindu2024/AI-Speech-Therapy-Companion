import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import Login from './pages/Login'
import NotFound from './pages/NotFound'
import PatientDashboard from './pages/PatientDashboard'
import TherapistDashboard from './pages/TherapistDashboard'
import { RequireRole } from './auth/RequireRole'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />

      {/* These routes render inside AppLayout's <Outlet /> */}
      <Route element={<AppLayout />}>
      
        <Route path="/patient" element={
          <RequireRole role="patient">
            <PatientDashboard />
          </RequireRole>
        }/>

        <Route path="/therapist" element={
          <RequireRole role="therapist">
            <TherapistDashboard /> 
          </RequireRole>
        }/>

      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App