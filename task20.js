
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


        // Calculating Taxable Income

        function calculate_taxableIncome(grossSalary, nssf, nhdf, nhif) {

            let taxable_income = grossSalary - (nssf + nhdf + nhif);

            return taxable_income;

        }

        let taxable_income = calculate_taxableIncome(
            gross_salary, nssf, nhdf, nhif
        );

        document.getElementById("taxable_income").innerHTML = taxable_income;


        // Calculating PAYE

        function calculate_payee(taxableIncome) {

            let payee;

            if (taxableIncome <= 24000) {

                payee = taxableIncome * 0.10;

            } else if (taxableIncome <= 32333) {

                payee = (24000 * 0.10) +
                    ((taxableIncome - 24000) * 0.25);

            } else if (taxableIncome <= 500000) {

                payee = (24000 * 0.10) +
                    (8333 * 0.25) +
                    ((taxableIncome - 32333) * 0.30);

            } else if (taxableIncome <= 800000) {

                payee = (24000 * 0.10) +
                    (8333 * 0.25) +
                    (467667 * 0.30) +
                    ((taxableIncome - 500000) * 0.325);

            } else {

                payee = (24000 * 0.10) +
                    (8333 * 0.25) +
                    (467667 * 0.30) +
                    (300000 * 0.325) +
                    ((taxableIncome - 800000) * 0.35);

            }

            // Subtracting personal tax relief

            payee = payee - 2400;

            if (payee < 0) {
                payee = 0;
            }

            return payee;

        }

        let payee = calculate_payee(taxable_income);

        document.getElementById("payee").innerHTML = payee;


        // TASK 20: Calculating Net Salary

        function calculate_netSalary(grossSalary, nhif, nhdf, nssf, payee) {

            let net_salary = grossSalary - (nhif + nhdf + nssf + payee);

            return net_salary;

        }

        let net_salary = calculate_netSalary(
            gross_salary, nhif, nhdf, nssf, payee
        );

        document.getElementById("net_salary").innerHTML = net_salary;

    });
