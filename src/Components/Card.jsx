import React from 'react'
import { FcLike,FcLikePlaceholder } from 'react-icons/fc'
import { toast } from 'react-toastify';
const Card = (props) => {
    let course = props.course;
    let likedCourses=props.likedCourses;
    let setLikedCourses=props.setLikedCourses;
    function clickhandler(){
        if (likedCourses.includes(course.id)) {
        setLikedCourses((prev) => prev.filter((id) => id !== course.id));
        toast.warning("Like removed");
        }else{
        if(likedCourses.length===0){
            setLikedCourses([course.id]);
        }else{
            setLikedCourses((prev)=>[...prev,course.id]);
        }
        toast.success("Liked Successfully");
       }
    }
    return (
        <div className='card'>
            <div className='card-image'>
                <img src={course.image.url} alt='course-image' />
            </div>
            <div className='like-button-container'>
                <button className='like-button' onClick={clickhandler}>
                    {
                        likedCourses.includes(course.id)?(<FcLike fontSize={20}/>):(<FcLikePlaceholder size={20}/>)
                    }
                </button>
            </div>
            <div className='card-content'>
                <p className='card-title'>{course.title}</p>
                <p className='card-description'>{
                      course.description.length>100?
                      (course.description.substr(0,100))+"...":(course.description)
                    }
                    
                </p>
            </div>
        </div>
    )
}

export default Card
