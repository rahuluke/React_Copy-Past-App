import { createBrowserRouter , RouterProvider } from 'react-router-dom'
import Home from './components/Home'
import NavBar from './components/NavBar'
import Paste from './components/Paste'
import ViewPaste from './components/ViewPaste'
import './index.css'


const router = createBrowserRouter([
   {
      path:"/",
      element:
      <div>
          <NavBar/>
          <Home/>
      </div>
    },
    {
      path:"/pastes",
      element:
      <div>
        <NavBar/>
        <Paste/>
      </div>
    },
    {
      path:"/pastes/:id",
      element:
      <div>
          <NavBar/>
          <ViewPaste/>
      </div>
    },
])


function App() {
  return (
    <div className='p-4 text-xl'>
      <RouterProvider router={router} />
    </div>
  )
}

export default App