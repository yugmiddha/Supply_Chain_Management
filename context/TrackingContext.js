import { createContext, useContext } from "react";
import { ethers } from "ethers";
import Tracking from "../artifacts/contracts/Tracking.sol/Tracking.json";

const TrackingContext = createContext();
const contractAddress = "PASTE_DEPLOYED_ADDRESS";

const getContract = async () => {
  const provider = new ethers.providers.Web3Provider(window.ethereum);
  const signer = provider.getSigner();
  return new ethers.Contract(contractAddress, Tracking.abi, signer);
};

export const TrackingProvider = ({ children }) => {
  const connectWallet = async () => {
    await window.ethereum.request({ method: "eth_requestAccounts" });
  };

  const createShipment = async (form) => {
    const contract = await getContract();
    const tx = await contract.createShipment(
      form.receiver,
      Date.now(),
      form.distance,
      ethers.utils.parseEther(form.price),
      { value: ethers.utils.parseEther(form.price) }
    );
    await tx.wait();
  };

  const getShipments = async (address) => {
    const contract = await getContract();
    return await contract.getShipments(address);
  };

  const completeShipment = async (sender, index) => {
    const contract = await getContract();
    const tx = await contract.completeShipment(sender, index);
    await tx.wait();
  };

  return (
    <TrackingContext.Provider value={{ connectWallet, createShipment, getShipments, completeShipment }}>
      {children}
    </TrackingContext.Provider>
  );
};

export const useTracking = () => useContext(TrackingContext);
