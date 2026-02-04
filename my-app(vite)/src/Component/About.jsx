import image from '../assets/download.jpg'
function About(){
    return(
        <>
        <div style={{display:'flex',justifyContent:'flex-start',alignItems:'flex-start'}}>
        <img src={image} alt="" style={{width:'400px',height:'400px' }} />
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus fugiat consequuntur maiores animi
             nihil debitis commodisoluta quidem, maxime eos! Culpa iste repellat quae suscipit sed vero eos 
             corporis nobis.
        </p>
        </div>
        </>
    )
}
export default About
