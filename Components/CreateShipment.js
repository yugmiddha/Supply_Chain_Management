import { useState } from "react";
import { useTracking } from "../context/TrackingContext";

export default function CreateShipment() {
  const { createShipment } = useTracking();
  const [form, setForm] = useState({ receiver:"", distance:"", price:"" });

  return (
    <form onSubmit={(e)=>{e.preventDefault();createShipment(form);}}>
      <input placeholder="Receiver" onChange={e=>setForm({...form,receiver:e.target.value})}/>
      <input placeholder="Distance" onChange={e=>setForm({...form,distance:e.target.value})}/>
      <input placeholder="Price" onChange={e=>setForm({...form,price:e.target.value})}/>
      <button type="submit">Create</button>
    </form>
  );
}
