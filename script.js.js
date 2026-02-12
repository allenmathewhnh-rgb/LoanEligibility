form=document.getElementById("ApplicantForm");

form.addEventListener('submit',function (e){

    e.preventDefault();


    let name =document.getElementById('name').value;
    let age =document.getElementById('age').value;
    let monthlySalary=document.getElementById('monthlySalary').value;
    let loanAmount=document.getElementById('loanAmount').value;
    let loanDuration=document.getElementById('loanDuration').value;
    let success = document.getElementById("successMsg");
    let isValid=true;



    let nameError=document.getElementById('nameError');
    let ageError=document.getElementById('ageError');
    let monthlySalaryError=document.getElementById('monthlySalaryError');
    let loanAmountError=document.getElementById('loanAmountError');
    let loanDurationError=document.getElementById('loanDurationError');
    
    nameError.innerHTML = "";
    ageError.innerHTML = "";
    monthlySalaryError.innerHTML = "";
    loanAmountError.innerHTML = "";
    loanDurationError.innerHTML = "";
    success.innerHTML = "";

    if (name===""){
        nameError.innerHTML='Must not be empty'
        isValid=false;
    }
    else if(name.length<3)
        nameError.innerHTML="minimum 3 characters";
        
    else{
        isValid = true;

        for(let i=0; i<name.length; i++){
            let ch = name[i];

            if(
                !(ch >= 'A' && ch <= 'Z') && !(ch >= "a" && ch <= 'z')
            ){
                isValid = false;
                break;
            }
        }

        if (!isValid){
            nameError.innerHTML='Only alphabets are allowed'
        }
     }

    if (age===""){
        ageError.innerHTML='Must not be empty';
        isValid=false;
     }
     else if (age < 21 || age > 60){
        ageError.innerHTML="Must be within the eligibility range(21 - 60)";
        isValid=false;
     }

    if (monthlySalary===""){
        monthlySalaryError.innerHTML='Must not be empty';
        isValid=false;
     
     }
    else if(isNaN(monthlySalary)){
        monthlySalaryError.innerHTML='Must be a number';
        isValid=false;
    }
    else if(monthlySalary < 10000){
        monthlySalaryError.innerHTML="Mark must be greater than 10,000";
        isValid=false;
    }
    if (loanAmount===""){
        loanAmountError.innerHTML='Must not be empty';
        isValid=false;
    }

    if (loanDuration===""){
        loanDurationError.innerHTML='Must not be empty';
        isValid=false;
     
     }
    else if(loanDuration < 0 || loanDuration > 30 ){
        loanDurationError.innerHTML="Mark must be between (0-30)";
        isValid=false;
    }

    if (isValid) {
        success.innerHTML = "Form Submitted Successfully";
        salary = Number(monthlySalary);
        amount = Number(loanAmount);
        duration = Number(loanDuration);
        age = Number(age);
        let annualIncome = salary * 12;
        let eligibility;
        if (age >= 21 && amount <= 20 * salary) {
            eligibility = "Eligible";
        } else {
            eligibility = "Not Eligible";
        }
        let totalPayable = amount + (amount * 0.10 * duration);
        let emi = totalPayable / (duration * 12);
        let category;
        if (emi <= 0.30 * salary) {
            category = "Safe";
        }
        else if (emi <= 0.50 * salary) {
            category = "Risky";
        }
        else {
            category = "Not Recommended";
        }
         document.getElementById("dEMIcategory").innerText = category;
         document.getElementById("dName").innerText = name;
         document.getElementById("dAnnualIncome").innerText = annualIncome;
         document.getElementById("dEligibility").innerText = eligibility;
         document.getElementById("dTotalAmount").innerText = totalPayable;
         document.getElementById("dEMI").innerText = emi;
    }
});


