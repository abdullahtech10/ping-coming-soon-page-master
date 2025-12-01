import {  FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa'
import '../index.css'
import { useState } from 'react'

function Home(){
    const [email, setEmail] = useState('')
    const [error, setError] = useState({})

    const handleSubmit = (e)=>{
        e.preventDefault()
        let tempError = {}

        if(!email.trim()){
            tempError.email = 'Email is required'
        }else if(!/\S+@\S+\.\S+/.test(email)){
            tempError.email = 'Please provide a valid email address'
        }

        setError(tempError)

        if(Object.keys(tempError).length === 0){
            alert('Submited Successfully')
            setEmail('')
        }
    }


    return(
        <div 
        className='container w-[500px] mx-auto text-center flex justify-center items-center min-h-screen flex-col max-sm:w-full max-sm:px-4'>

            <img src="/assets/images/logo.svg" alt="" 
            className='mx-auto mb-4'/>
            <h1 
            className='text-3xl font-light text-[hsl(0,0%,59%)] mb-2'>
                We are launching  <span className='font-bold text-[hsl(209,33%,12%)]'
                >soon!</span></h1>
            <p className='mb-3'
            > Subscribe and get notified</p>

            <form 
            onSubmit={handleSubmit}
            className='flex justify-between items-start w-full gap-3 mb-7 max-sm:flex-col'>
                <div 
                className='w-[75%] max-sm:w-full'>
                    <input 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email" 
                    placeholder='Your email address' 
                    className={`
                    border  rounded-full w-full pl-3 py-2 text-[hsl(0,0%,59%)] outline-none
                    ${error.email ? 'border-[hsl(354,100%,66%)]' : 'border-[hsl(223,100%,88%)]'}
                    `}/>

                    {error.email && <p className='text-[hsl(354,100%,66%)] text-left'>{error.email}</p>}
                </div>

                <button type='submit' 
                className=' bg-[hsl(223,87%,63%)] text-white p-2 w-[30%] rounded-full font-semibold cursor-pointer hover:bg-[hsl(223,87%,63%,.6)] max-sm:w-full'
                > Notify Me</button>
            </form>

            <img src="/assets/images/illustration-dashboard.png" alt="" />

            <div 
            className='text-[hsl(223,87%,63%)] flex gap-2 my-2 max-sm:mt-8'>
                <button 
                className='border border-[hsl(0,0%,59%)] p-1 rounded-[50%] hover:bg-[hsl(223,87%,63%)] hover:text-white hover:border-none]'>
                    <FaFacebookF/>
                </button>
                <button className='border border-[hsl(0,0%,59%)] p-1 rounded-[50%] hover:bg-[hsl(223,87%,63%)] hover:text-white hover:border-none]'>
                    <FaTwitter/>
                </button>
                <button className='border border-[hsl(0,0%,59%)] p-1 rounded-[50%] hover:bg-[hsl(223,87%,63%)] hover:text-white hover:border-none]'>
                    <FaInstagram/>
                </button>
            </div>

            <p 
            className='text-[14px] text-[hsl(0,0%,59%)]'
            >&copy; Copyright Ping. All rights reserved.</p>
              

        </div>
    )
}

export default Home