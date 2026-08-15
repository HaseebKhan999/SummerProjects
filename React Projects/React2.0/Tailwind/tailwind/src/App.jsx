import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

function App (){
  const testimonials = [
  {
    id: 1,
    image: "https://cdn.pixabay.com/photo/2020/11/30/17/21/businessman-5791566_1280.jpg",
    quote:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia corporis illo sed dicta amet perferendis.",
    status: "Satisfied",
  },
  {
    id: 2,
    image: "https://cdn.pixabay.com/photo/2023/04/03/04/48/woman-7895953_1280.jpg",
    quote:
      "Voluptatem accusantium doloremque laudantium totam rem aperiam eaque ipsa quae ab illo inventore veritatis.",
    status: "Very Happy",
  },
  {
    id: 3,
    image: "https://cdn.pixabay.com/photo/2019/10/22/13/43/man-4568761_1280.jpg",
    quote:
      "Ut enim ad minima veniam quis nostrum exercitationem ullam corporis suscipit laboriosam nisi ut aliquid.",
    status: "Impressed",
  },
];
  return (
    <>
    <Section1 testimonials={testimonials}></Section1>
    <Section2></Section2>
    </>
  )
}

export default App
