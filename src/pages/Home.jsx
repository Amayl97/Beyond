import Fetch_Data from "../components/Fetch_Data";
import "../style/home_page.css"
import Front_sec from "../components/Front_sec";


function Home(){

    return(
      <div className="home">
           <Front_sec/>
          <Fetch_Data/>
      </div>
    );
}

export default Home;