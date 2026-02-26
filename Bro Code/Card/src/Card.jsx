import profilePic from './assets/profile.jpg'

function Card() {
    return(
        <div className="card">
            <img className='card-image' src={profilePic} alt="Profile Picture" height={400} width={300}/>
            <h2 className='card-title'>Yuva</h2>
            <p className='card-text'> I love to learn Codings </p>
        </div>
    )
}

export default Card