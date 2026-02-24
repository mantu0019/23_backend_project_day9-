 import React from 'react'
import AppRoutes from './AppRoutes'
import { AuthProvider } from './feature/auth/auth.context.jsx'
 
 const App = () => {
   return (
     <div>
     <h1>this is home pages</h1>
   <AuthProvider>
     <AppRoutes/>

   </AuthProvider>


     </div>
   )
 }
 
 export default App