import React from 'react'
import Header from '../Components/Header/Header'
import { Outlet } from 'react-router-dom'


const Layout = () => {
  return (
    <div className='flex flex-col h-[100vh] w-full'>
      <div className='h-[10%] w-full'>
        <Header/>
      </div>
      <div className='overflow-y-auto h-[90%]'>
        <Outlet/>
      </div>
    </div>
  )
}

export default Layout
