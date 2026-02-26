import { useState , useEffect} from 'react';
// import React from './assets/react.svg'


// const styles = {
//     backgroundColor:"black",
//     width : "100px",
//     height : "150px",
//     padding : "20px"
//     // paddingTop: "20px" 
// }

function Course({name="Yuva Code" , price="Priceable" , image=React, ...props}){
     
    // let purchased = false; 
    const [purchased,setPurchased] = useState(false);
    // const [datas,setDatas] = useState(false)
    const [discount,setDiscount] = useState(price)
    

    function BuyCourse(amt){
        console.log(name,"purchased with",discount,"% discount ");
        setPurchased('true');
        setDiscount(discount - amt)
        console.log(purchased);
        // setDatas(!datas)
  
        
        // console.log(e);
        
    }


    return(
        <>
        <div className="card">
            <img src={image} alt="" />
            <h3>{name}</h3>
            <p>{discount}</p>
            <button onClick={(event)=> BuyCourse(20) } >Buy Now</button>
            <button onClick={() => props.handleDelete?.(props.id)}>Delete</button>
            {/* <p >{purchased ? "Already Purchased": "Get it Now"}</p> */}
            <p>{purchased}</p>
        </div>
        </>
    )
}


// Course.defaultProps = {
//     name : "Yuva Code",    
//     price : "Pricable",
//     image : HTML
// }

export default Course


// Alternative Solution:


// import { useState } from 'react';
// import ReactLogo from './assets/react.svg';

// function Course({ name = "Yuva Code", price = "Pricable", image = ReactLogo }) {
//   const [purchased, setPurchased] = useState(false);

//   function buyCourse(discount) {
//     console.log(`${name} purchased with ${discount}% discount`);
//     // use functional update to avoid stale state
//     setPurchased(prev => !prev);
//   }

//   return (
//     <div className="card">
//       <img src={image} alt={name} />
//       <h3>{name}</h3>
//       <p>{price}</p>

//       <button onClick={() => buyCourse(10)} disabled={purchased}>
//         {purchased ? 'Purchased' : 'Buy Now'}
//       </button>

//       <p>{purchased ? 'Already Purchased' : 'Get it Now'}</p>
//     </div>
//   );
// }

// export default Course;