// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

/**
 * @title TippyContract
 * @dev A simple contract for handling tips on RemixTippy
 */
contract TippyContract {
    // Events
    event TipSent(address indexed from, address indexed to, uint256 amount, string message);
    event CreatorRegistered(address indexed creator, string displayName);
    event CreatorUpdated(address indexed creator, string displayName);
    
    // Structs
    struct Creator {
        address walletAddress;
        string displayName;
        bool isRegistered;
        uint256 registeredAt;
    }
    
    struct Tip {
        address from;
        address to;
        uint256 amount;
        string message;
        uint256 timestamp;
    }
    
    // State variables
    mapping(address => Creator) public creators;
    mapping(address => Tip[]) public creatorTips;
    address public owner;
    uint256 public serviceFeePercentage; // In basis points (e.g., 250 = 2.5%)
    
    // Constructor
    constructor(uint256 _serviceFeePercentage) {
        owner = msg.sender;
        serviceFeePercentage = _serviceFeePercentage;
    }
    
    // Modifiers
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }
    
    // Functions
    
    /**
     * @dev Register as a creator
     * @param _displayName The display name of the creator
     */
    function registerCreator(string memory _displayName) external {
        require(!creators[msg.sender].isRegistered, "Creator already registered");
        require(bytes(_displayName).length > 0, "Display name cannot be empty");
        
        creators[msg.sender] = Creator({
            walletAddress: msg.sender,
            displayName: _displayName,
            isRegistered: true,
            registeredAt: block.timestamp
        });
        
        emit CreatorRegistered(msg.sender, _displayName);
    }
    
    /**
     * @dev Update creator profile
     * @param _displayName The new display name of the creator
     */
    function updateCreator(string memory _displayName) external {
        require(creators[msg.sender].isRegistered, "Creator not registered");
        require(bytes(_displayName).length > 0, "Display name cannot be empty");
        
        creators[msg.sender].displayName = _displayName;
        
        emit CreatorUpdated(msg.sender, _displayName);
    }
    
    /**
     * @dev Send a tip to a creator
     * @param _to The address of the creator
     * @param _message An optional message to include with the tip
     */
    function sendTip(address _to, string memory _message) external payable {
        require(msg.value > 0, "Tip amount must be greater than 0");
        require(creators[_to].isRegistered, "Recipient is not a registered creator");
        
        // Calculate service fee
        uint256 serviceFee = (msg.value * serviceFeePercentage) / 10000;
        uint256 tipAmount = msg.value - serviceFee;
        
        // Record the tip
        Tip memory newTip = Tip({
            from: msg.sender,
            to: _to,
            amount: tipAmount,
            message: _message,
            timestamp: block.timestamp
        });
        
        creatorTips[_to].push(newTip);
        
        // Transfer the tip to the creator
        (bool success, ) = _to.call{value: tipAmount}("");
        require(success, "Transfer to creator failed");
        
        // Transfer the service fee to the contract owner
        (bool feeSuccess, ) = owner.call{value: serviceFee}("");
        require(feeSuccess, "Transfer of service fee failed");
        
        emit TipSent(msg.sender, _to, tipAmount, _message);
    }
    
    /**
     * @dev Get the number of tips received by a creator
     * @param _creator The address of the creator
     * @return The number of tips received
     */
    function getTipCount(address _creator) external view returns (uint256) {
        return creatorTips[_creator].length;
    }
    
    /**
     * @dev Update the service fee percentage (only owner)
     * @param _serviceFeePercentage The new service fee percentage in basis points
     */
    function updateServiceFeePercentage(uint256 _serviceFeePercentage) external onlyOwner {
        require(_serviceFeePercentage <= 1000, "Service fee cannot exceed 10%");
        serviceFeePercentage = _serviceFeePercentage;
    }
    
    /**
     * @dev Withdraw contract balance (only owner)
     */
    function withdraw() external onlyOwner {
        (bool success, ) = owner.call{value: address(this).balance}("");
        require(success, "Withdrawal failed");
    }
    
    /**
     * @dev Check if an address is a registered creator
     * @param _address The address to check
     * @return Whether the address is a registered creator
     */
    function isCreator(address _address) external view returns (bool) {
        return creators[_address].isRegistered;
    }
    
    /**
     * @dev Get creator information
     * @param _address The address of the creator
     * @return walletAddress The wallet address of the creator
     * @return displayName The display name of the creator
     * @return isRegistered Whether the address is a registered creator
     * @return registeredAt When the creator registered
     */
    function getCreator(address _address) external view returns (
        address walletAddress,
        string memory displayName,
        bool isRegistered,
        uint256 registeredAt
    ) {
        Creator memory creator = creators[_address];
        return (
            creator.walletAddress,
            creator.displayName,
            creator.isRegistered,
            creator.registeredAt
        );
    }
}

