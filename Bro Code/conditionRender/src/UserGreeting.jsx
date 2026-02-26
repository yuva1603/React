import PropTypes from 'prop-types'
function UserGreeting(props){

    //      M E T H O D    1

     if(props.isLoggedIn){
        return <h2 className="text-3xl bg-purple-500 m-3 w-max text-center p-3">Welcome {props.username}</h2>
     }
    //  We can run without else when one condition exist
     else  
        {
        return <h2 className="text-3xl bg-red-600 m-3 text-center p-20 pt-10">Please Login To Continue</h2>
     }

    //      M E T H O D - 2

//     return(props.isLoggedIn ?
//          <h2 className="text-3xl font-arial text-emerald-700 bg-yellow-300 m-3 text-center ">Welcome {props.username}</h2>
//          : <h2 className="text-2xl font-serif text-white bg-red-600 m-3 text-center">Please Login To Continue</h2>)
// }

//         M E T H O D - 3

// const welMsg = <h2 className="text-3xl font-arial text-emerald-700 bg-yellow-300 m-3 text-center ">Welcome {props.username}</h2>
// const logProm = <h2 className="text-2xl font-serif text-white bg-red-600 m-3 text-center">Please Login To Continue</h2>

// return(props.isLoggedIn ? welMsg : logProm);

}
// UserGreeting.proptypes = {
//     isLoggedIn : PropTypes.bool,
//     username: PropTypes.string,
// }
// UserGreeting.defaultProps = {
//     isLoggedIn: false,
//     username: 'Guests',
// }

export default UserGreeting