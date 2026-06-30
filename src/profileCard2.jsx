import './profileCard2.css'
import proImg from './assets/chisco.jpeg'
import { FiUser } from "react-icons/fi";
import { FaRegIdBadge } from "react-icons/fa";
 
function ProfileCard2() {

  return (
    <section className='cardContainer'>
        <div className='cardWrapper'>
            <div className='imgCon'>
                <img src={proImg} alt=" card image" className='cardImg' />
            </div>

           
           <div className='titleCon'>
            <h2>Odo Gideon Chibuzo</h2>
            <p>Web Developer who values simplicity and usability </p>
            </div>

             <div className="profileStats">
               <div className="stat">
                 <FiUser className="statIcon" />
                 <span>423</span>
               </div>

               <div className="stat">
                 <FaRegIdBadge className="statIcon" />
                 <span>42</span>
               </div>

               
                <button className='followBtn'>Follow</button>
              
            </div> 


        </div>
    </section>
  )
}

export default ProfileCard2