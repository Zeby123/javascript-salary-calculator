
document.getElementById("tax_form")
    .addEventListener("submit", function (event) {

        event.preventDefault();

        // Getting input values

        let basic_salary = Number(document.getElementById("basic_salary").value);

        let benefits = Number(document.getElementById("benefits").value);


        // Calculating Gross Salary

        function calculate_GrossSalary(basic, benefits) {

            return basic + benefits;

        }

        let gross_salary = calculate_GrossSalary(basic_salary, benefits);

        document.getElementById("gross").innerHTML = gross_salary;


        // Calculating NHIF

        function calculate_nhif(grossSalary) {

            let nhif;

            if (grossSalary <= 5999) {
                nhif = 150;

            } else if (grossSalary <= 7999) {
                nhif = 300;

            } else if (grossSalary <= 11999) {
                nhif = 400;

            } else if (grossSalary <= 14999) {
                nhif = 500;

            } else if (grossSalary <= 19999) {
                nhif = 600;

            } else if (grossSalary <= 24999) {
                nhif = 750;

            } else if (grossSalary <= 29999) {
                nhif = 850;

            } else if (grossSalary <= 34999) {
                nhif = 900;

            } else if (grossSalary <= 39999) {
                nhif = 950;

            } else if (grossSalary <= 44999) {
                nhif = 1000;

            } else if (grossSalary <= 49999) {
                nhif = 1100;

            } else if (grossSalary <= 59999) {
                nhif = 1200;

            } else if (grossSalary <= 69999) {
                nhif = 1300;

            } else if (grossSalary <= 79999) {
                nhif = 1400;

            } else if (grossSalary <= 89999) {
                nhif = 1500;

            } else if (grossSalary <= 99999) {
                nhif = 1600;

            } else {
                nhif = 1700;
            }

            return nhif;

        }

        let nhif = calculate_nhif(gross_salary);

        document.getElementById("nhif").innerHTML = nhif;


        // Calculating NSSF

        function calculate_nssf(grossSalary) {

            let nssf;

            if (grossSalary <= 18000) {

                nssf = grossSalary * 0.06;

            } else {

                nssf = 18000 * 0.06;

            }

            return nssf;

        }

        let nssf = calculate_nssf(gross_salary);

        document.getElementById("nssf").innerHTML = nssf;


        // Calculating NHDF

        function calculate_nhdf(grossSalary) {

            let nhdf = grossSalary * 0.015;

            return nhdf;

        }

        let nhdf = calculate_nhdf(gross_salary);

        document.getElementById("nhdf").innerHTML = nhdf;


        // TASK 18: Calculating Taxable Income

        function calculate_taxableIncome(grossSalary, nssf, nhdf, nhif) {

            let taxable_income = grossSalary - (nssf + nhdf + nhif);

            return taxable_income;

        }

        let taxable_income = calculate_taxableIncome(
            gross_salary, nssf, nhdf, nhif
        );

        document.getElementById("taxable_income").innerHTML = taxable_income;

    });
