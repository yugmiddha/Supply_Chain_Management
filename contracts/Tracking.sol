// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Tracking {
    struct Shipment {
        address sender;
        address receiver;
        uint256 pickupTime;
        uint256 deliveryTime;
        uint256 distance;
        uint256 price;
        bool isPaid;
        bool isDelivered;
    }

    mapping(address => Shipment[]) public shipments;

    function createShipment(address _receiver,uint256 _pickupTime,uint256 _distance,uint256 _price) public payable {
        require(msg.value == _price);
        shipments[msg.sender].push(Shipment(msg.sender,_receiver,_pickupTime,0,_distance,_price,true,false));
    }

    function completeShipment(address _sender,uint index) public {
        Shipment storage s = shipments[_sender][index];
        require(msg.sender==s.receiver);
        s.isDelivered=true;
        s.deliveryTime=block.timestamp;
        payable(s.sender).transfer(s.price);
    }

    function getShipments(address user) public view returns(Shipment[] memory){
        return shipments[user];
    }
}
