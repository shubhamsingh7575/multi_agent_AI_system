import { signInWithPopup } from 'firebase/auth';
import React from 'react'
import { auth, googleProvider } from '../utils/firebase';
function App() {
  const googleLogin = async () => {
      const data = await signInWithPopup(auth, googleProvider);
      console.log(data)
  }

  return (
    <div classname='w-full h-screen bg-black'>
      <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded' onClick={googleLogin}>
        continue with google!
      </button>
    </div>
  )
}

export default App