import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className='h-full w-63 rounded-4xl overflow-hidden relative shrink-0'>
      <img 
      className='h-full w-full object-cover'
      src={props.img}
       />
      <RightCardContent id={props.id} intro={props.intro} tag={props.tag} tagColor={props.tagColor}/>
    </div>
  )
}

export default RightCard
