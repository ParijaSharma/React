import React from 'react'
import Section1 from './components/section1/section1'
import Section2 from './components/section2/section2'
const App = () => {
const users = [
  {
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=688',
    intro: 'Young professionals who prefer fast, mobile-first banking with instant insights and a seamless experience.',
    tag: 'Satisfied',
   tagColor: '#A8D5BA' 
  },
  {
    img: 'https://images.unsplash.com/photo-1752778935805-e50347ada681?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
    intro: 'Freelancers and digital nomads seeking flexible, easy-to-manage financial tools for a mobile lifestyle.',
    tag: 'Not Satisfied',
    tagColor: '#D4A373' 
  },
  {
    img: 'https://media.istockphoto.com/id/1746066866/photo/smiling-woman-using-digital-tablet-at-office.jpg?s=612x612&w=is&k=20&c=ap8M04XJ8OeYxzDpEtvRdojl3JJt9cAJqWivh5TIQJY=',
    intro: 'Families and savers focused on secure investments, smart budgeting, and long-term financial stability.',
    tag: 'Happy',
    tagColor: '#E5989B'
  },
  {
    img: 'https://plus.unsplash.com/premium_photo-1661641353075-f0eaf2d82aae?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=735',
    intro: 'Entrepreneurs and startups looking for personalized credit options and business growth support.',
    tag: 'UnderBanked',
     tagColor: '#7C8C56' 
  },
  {
    img: 'https://media.istockphoto.com/id/1879687509/photo/business-woman.jpg?s=612x612&w=0&k=20&c=OS5Tlufz2bY6PrXb1PcBPTmYJE6qE71Qu69uTx9yLjw=',
    intro: 'Independent professionals in need of adaptive, growth-driven financial solutions and accessible credit.',
    tag: 'UnderBanked',
    tagColor: '#D97B66'
  }
];

  return (
    <div>
       <Section1 users= {users}/>
      <Section2/>
    </div>
     
  )
}

export default App
