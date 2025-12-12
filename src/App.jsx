import { useState, useCallback, useEffect, useRef } from 'react'

function App() {
  const [length, setlength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")

  //useRef hook
const passwordRef = useRef(null)

  const passwordGenerator =useCallback(()=>{
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*()_+{}?><"

    for (let i = 0; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }
    setPassword(pass)
  },[length,numberAllowed,charAllowed,setPassword])

  const copyPasswordToClipboard = useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  },[password])

  useEffect (()=>{
    passwordGenerator()
  },[length,numberAllowed,charAllowed,passwordGenerator])

  return (
    <>
  <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-10 py-5 my-10 bg-gray-700 text-orange-500'>
        <h1 className='text-white px-15 my-4'>password Generator</h1>

    <input type="text"
     value={password} 
     className='outline-none w-full py-1 px-3'
     placeholder='password'
     ref={passwordRef}
      />
      <button onClick={copyPasswordToClipboard}
      className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>
      copy</button>
      
    <div className='flex text-sm gap-x-2'>
       </div> 
      <div className='flex items-center gap-x-1'>
        <input type="range"
        min={6}
        max={100}
        value={length}
        className='cursor-pointer' 
        onChange={(e)=>{setlength(e.target.value)}}
        />
        <label >length: {length}</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input type="checkbox"
          defaultChecked ={numberAllowed}
          id='numberInput'
          onChange={()=>{
            setNumberAllowed((prev)=> !prev);
          }}
          />
          <label htmlFor="numberInput">Numbers</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input type="checkbox"
          defaultChecked ={charAllowed}
          id='characterInput'
          onChange={()=>{
            setCharAllowed((prev)=> !prev);
          }}
          />
        <label htmlFor="characterInput">Characters</label>
        
        </div>
        </div>
    </>
  )
}

export default App
