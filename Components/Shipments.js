import { useEffect, useState } from "react";
import { useTracking } from "../context/TrackingContext";

export default function Shipments(){
  const { getShipments, completeShipment } = useTracking();
  const [data,setData]=useState([]);

  useEffect(()=>{load();},[]);

  const load = async ()=>{
    const addr = window.ethereum.selectedAddress;
    const res = await getShipments(addr);
    setData(res);
  };

  return (
    <div>
      {data.map((item,i)=>(
        <div key={i}>
          <p>{item.receiver}</p>
          {!item.isDelivered && <button onClick={()=>completeShipment(item.sender,i)}>Deliver</button>}
        </div>
      ))}
    </div>
  );
}
