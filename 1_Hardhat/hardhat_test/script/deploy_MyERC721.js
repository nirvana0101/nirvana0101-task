const {ethers} = require("hardhat");

async function main(){
    const MyERC721 = await ethers.getContractFactory("MyERC721");
    const token = await MyERC721.deploy();
    const contract =await token.waitForDeployment();
    const address = await contract.getAddress();
    console.log("Token deployed to:", address);
}
main().then(()=>process.exit(0)).catch(error=>{
    console.log(error.message);
    process.exit(1);
})
