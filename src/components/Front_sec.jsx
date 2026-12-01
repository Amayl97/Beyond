import "../style/front_comp.css";
import Img from "../assets/img1.jpg"


function Front_sec(){
    return(
     <div className="homeCont">
        <div className="leftCont">
            <h1>Find the Best Products<br/> in the Town</h1>
            <p>A little bit of shopping, a whole lot of happiness.<br/> Discover things you'll love, all in one place.</p>
            <p className="cta">Check the Products below</p>
        </div>
        <div className="rightCont">
            <img src={Img} alt="product demo img" />
        </div>
     </div>
    );
}

export default Front_sec;