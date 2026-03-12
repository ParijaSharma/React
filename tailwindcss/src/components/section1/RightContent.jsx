import React from 'react'
import Arrow from './Arrow'
import Herotext from './Herotext'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id="right" className='w-2/3 flex flex-nowrap gap-4 rounded-4xl overflow-x-auto h-full p-5 '>
      {props.users.map(function (elem,idx) {
        return <RightCard  key = {idx} id={idx+1} img = {elem.img} intro = {elem.intro} tag={elem.tag} tagColor={elem.tagColor}/>
      })}
    </div>
  )
}

export default RightContent
