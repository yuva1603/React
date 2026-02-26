import { useState , useEffect } from 'react';
import Course from './Course';
import useFetch from './useFetch';


function CourseList(){

    const[courses, error,dummy, setDummy] = useFetch('http://localhost:3000/courses');
    
    
    function handleDelete(id){
        const newCourses = courses.filter((course)=> course.id != id)
        setCourses(newCourses);
    }

//courses.sort((x,y)=> x.price-y.price) // -  Sort the values by asc and desc

// const vfmCourses = courses.filter((course)=> course.price<200) // - filter the values using required


    if(!courses){
        return (
        <>
        {!error && <img src="data/assets/loading.gif" />}
        {error && <h1>{error}</h1>}
        </>
    )
    }


const coursesList = courses.map((course)=> (
    <Course
        key={course.id}   // - using map make the code redauct ease
        name={course.name}
        image={course.image}
        price={course.price}
        rating={course.rating}
        handleDelete={handleDelete}
        id={course.id}
    />
))
    return(
        <>
        {coursesList}
        <button onClick={()=>{setDummy(false)}}>dummy</button>
        </>
    )
}

export default CourseList