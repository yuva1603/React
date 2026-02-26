import './App.css'
import PropTypes from 'prop-types' 

function Student(props) {
    return(
        <div className="text-xl font-mono p-3 m-2 border-2 border-black">
            <p className='m-0'>Name : {props.name || "Guest"}</p>
            <p>Age : {props.age || 0}</p>
            <p>Student : {props.isStudent ? "Yes":"No"}</p>
        </div>
    )
}

Student.propTypes = {
    name:PropTypes.string,
    age: PropTypes.number,
    isStudent: PropTypes.bool,
}
// Student.defaultProps = {
//     name:'Yuba',
//     age:0,
//     isStudent: false,
// };

export default Student