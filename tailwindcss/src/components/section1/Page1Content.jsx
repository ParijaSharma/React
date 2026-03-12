import React from 'react'
import RightContent from './RightContent'
import LeftContent from './LeftContent'
const Page1Content = (props) => {
  return (
    <div className=' flex py-9 items-center h-[90vh] gap-10 '>
      <LeftContent/>
      <RightContent users={props.users}/>
     
    </div>
  )
}

export default Page1Content
