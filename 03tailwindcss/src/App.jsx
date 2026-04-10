import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './component/Card';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1 className="bg-red-500 text-white p-4">chai aur react with tailwind</h1>
    |<Card/>
    </>
     )
     }

export default App;
