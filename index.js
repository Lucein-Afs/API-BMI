function calculateBMI(){

    const height = document.getElementById('height').value;
    const weight = document.getElementById('weight').value;

    if (weight === "" || height === "") {
        document.getElementById('BMI').innerText = "ผมขอเลขได้ป่าวพี่บ่าว";
        document.getElementById('result').innerText = "Result : ";
        return; 
    }


 fetch(`http://localhost:3000/bmi?height=${height}&weight=${weight}`)
        .then(res => res.json())
        .then(data => {
            document.getElementById('BMI').innerText = "BMI : " + data.bmi;
            document.getElementById('result').innerText = "Result :" + data.result;
        });    
    }