let units = 250;
let customerType = "Residential";
/*Billing Rules
Residential
First 100 units      → ₹5/unit
Next 100 units       → ₹7/unit
Above 200 units      → ₹10/unit */
function calculateBill(units, customerType) {
    let bill;
    if (customerType === "Residential") {
        //Residential part
        if (units <= 100) {
            bill = units * 5;
        } else if (units <= 200) {
            bill = 500 + (units - 100) * 7;
        } else {
            bill = 1200 + (units - 200) * 10;
        }
    } else {
        /*Billing Rules
        commercial rates
        First 100 units      → ₹8/unit
        Next 100 units       → ₹10/unit
        Above 200 units      → ₹15/unit */
        if (units <= 100) {
            bill = units * 8;
        } else if (units <= 200) {
            bill = 800 + (units - 100) * 10;
        } else {
            bill = 1800 + (units - 200) * 15;
        }
    }
    if (bill > 5000) {
        let discount = bill * 10 / 100;
        let finalBill = bill - discount;
        return finalBill;
    } else {
        return bill;
    }
}
console.log(calculateBill(250, "Residential"));
console.log(calculateBill(250, "commercial"));