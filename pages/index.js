import CreateShipment from "../components/CreateShipment";
import Shipments from "../components/Shipments";

export default function Home(){
  return(
    <div>
      <h1>Supply Chain DApp</h1>
      <CreateShipment/>
      <Shipments/>
    </div>
  );
}
