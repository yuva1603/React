import { useState } from "react";
import reactLogo from "./assets/react.svg";


const Card =({title})=>{
    return(
        <div>
            <h2>{title} </h2>
        </div>
    )
}
const App =()=>{
    return(
        <>
        x<h2>Functional Arrow Component</h2>
        <Card title="Star Wars" ratings={5} isCool={true} actors={[{name:'Hero'}]}/>
        <Card title="Avatar"/>
        <Card title="The Lion King"/>
        </>
    )
}
export default App;