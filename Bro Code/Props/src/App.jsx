// Props - read only properties that are shared betwen components
//         <A parent Component can send data to a Child Component.
//         <Component key = value>


// Props Types - a mechanism that ensures that the passed value is 
//               of the correct datatype.
//               age : PropTypes.number

// Default Props - default values for props in case they are not passed
//                 from the parent component 
//                 name : "Guest"
import Student from './Student'

function App() {  

  return(
  <>
      <Student name="Sponge Bob" age={30} isStudent={true}/>
      <Student name='Patrick' age={42} isStudent={false} />
      <Student name='Squidward' age={50} isStudent={false} />
      <Student name='Sandy' age={27} isStudent={true}/>
      <Student name='yuva' age={25} />
  </>
  )
}

export default App
