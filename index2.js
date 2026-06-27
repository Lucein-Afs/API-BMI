const express = require('express')
const cors = require('cors')

const app = express()  
app.use(express.json());
app.use(cors())

    app.get("/bmi", (req, res) => {
        const weight = parseFloat(req.query.weight);
        const height = parseFloat(req.query.height);

                if (isNaN(weight) || isNaN(height)) {
        return res.json({ "bmi":"ขอเลขตะพี่" });
    }

    const bmi = weight/(height/100) ** 2;


    if(bmi < 18.5){
        result = "Underweight"
    } else if (bmi < 24.9) {
        result = "Normal weight"
    } else if (bmi < 29.9) {
        result = "Overweight"
    } else {
        result = "Obesity"
    }

    res.json({
        "bmi": bmi.toFixed(2),
        "result": result
    });
})
app.listen(3000, () => { 
    console.log("Server starts successfully"); 
})