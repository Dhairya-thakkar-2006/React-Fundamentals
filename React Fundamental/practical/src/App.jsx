import { useState } from 'react'
import './App.css'
import JsxDemo from './JsxDemo'
import WelcomeMessage from './WelcomeMessage'
import Greeting from './Greeting'
import UserCard from './UseCard'
import Counter from './Counter'
import ClickStatus from './ClickStatus'
import LiveInput from './LiveInput'
import FruitList from './FruitList'
import UserList from './UserList'
import ControlledForm from './ControlledForm'
import ApiData from './ApiData'
import ReduxCounter from './ReduxCounter'
import UseRefDemo from './UseRefDemo'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import TodoRecoil from './TodoRecoil'
import CrudRedux from './CrudRedux'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        {/* <h1>Hello, React!</h1>
        <JsxDemo/>
        <WelcomeMessage />
        <Greeting name="Aman" />
        <UserCard name="Aman" age={22} location="Ahmedabad" />
        <Counter /> */}
        <ClickStatus />
        <LiveInput />
        <FruitList />
        <UserList />
        {/* <ControlledForm/>
        <ApiData />
        <ReduxCounter />
        <UseRefDemo /> */}
      </div>
      {/* <nav>
        <Link to="/">Home</Link> | 
        <Link to="/about">About</Link> | 
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes> */}

      <div style={{ padding: "20px", fontFamily: "Arial" }}>
      {/* <h1>Redux Counter</h1>
      <ReduxCounter />

      <hr />

      <h1>Recoil Todo App</h1>
      <TodoRecoil />

      <hr /> */}

      {/* <h1>Redux Toolkit CRUD App</h1>
      <CrudRedux /> */}
    </div>
      
    </>
  )
}

export default App
