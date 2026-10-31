import { signInWithPopup } from 'firebase/auth';
import React from 'react'
import { auth, googleProvider } from '../utils/firebase';
function App() {

  const handleLogin = async (token) => {
    try {
      const { data } = await api.post("/auth/login",{token});
      console.log(data);
    } catch (error) {
      console.error(error);
    }
  }

  const googleLogin = async () => {
      const data = await signInWithPopup(auth, googleProvider);
      const token = await data.user.getIdToken();
      await handleLogin(token);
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