import Fetch_Data from "../components/Fetch_Data";
import "../style/home_page.css"


function Home(){
    return(
      <div className="home">
        <div className="topBanner">
          <p>Maybe your soul needs Seoul 🤍</p>
        </div>
          <Fetch_Data/>
      </div>
    );
}

export default Home;