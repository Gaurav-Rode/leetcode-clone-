const validator = require("validator");

const validateData = function(data){
    
    //here we have just checked all the data is present and in proper format

    const manditField = ["firstname","email","password"];

    const ispresent = manditField.every((key)=> Object.keys(data).includes(key));
    if(!ispresent){
        throw new Error("Data is not present properly.");
    }
    if(!validator.isEmail(data.email)){
        throw new Error("Email is not in  proper format.")
    }
    if(!validator.isStrongPassword(data.password)){
        throw new Error("Password is not strong.")
    }

}

module.exports= validateData;