import React from 'react'
import { useParams } from 'react-router-dom'

const CourseDetail = () => {

    const params=useParams();
    console.log(params)
  return (
    <div>
      <h1>{params.courseId} Course Details</h1>
    </div>
  )
}

export default CourseDetail
