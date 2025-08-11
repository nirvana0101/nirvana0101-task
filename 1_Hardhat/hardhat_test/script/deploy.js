const {ethers} = require("hardhat");

async function main(){
    const MyToken = await ethers.getContractFactory("MyToken");
    const token = await MyToken.deploy(100000);
    const contract =await token.waitForDeployment();
    const address = await contract.getAddress();
    console.log("Token deployed to:", address);
}
main().then(()=>process.exit(0)).catch(error=>{
    console.log(error.message);
    process.exit(1);
})
