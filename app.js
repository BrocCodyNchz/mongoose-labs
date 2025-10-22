const dotenv = require(`dotenv`);
dotenv.config();
const mongoose = require(`mongoose`)
const prompt = require('prompt-sync')();
const Customer = require(`./models/customer.js`)

//Connection to MONGODB and Display Loop
console.log(process.env.MONGODB_URI);

const displayLoop = async() => {
    let running = true;
    while (running) {
        display();
        let choice = prompt(`What would you like to do today? `);

        if (choice.trim() === `1`) {
            await createCustomer();
        } else if (choice.trim() === `2`) {
            await viewCustomer();
        } else if (choice.trim() === `3`) {
            await updateCustomer();
        } else if (choice.trim() === `4`) {
            await deleteCustomer();
        } else if (choice.trim() === `5`) {
            running = false;
            console.log(`Thank you for using our CRM!`);
        }
    }
}

const runCRM = async() => {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log(`Connection Successful!`);
    await displayLoop();
    await mongoose.disconnect();
}

//Option 1: Creating a customer
const createCustomer = async() => {
    let name = prompt(`What is the customer's name? `);
    let ageInput = prompt(`What is the customer's age? `);
    let age = parseInt(ageInput, 10);

    let newCustomer = await Customer.create({ name:  name, age:  age });
    console.log(`${newCustomer.name} was created!`)
}

//Option 2: Viewing customers
const viewCustomer = async() => {
    let customers = await Customer.find({});
    console.log(customers)
}

//Option 3: Updating a customer
const updateCustomer = async() => {
    let idToUpdate = prompt(`Enter the ID of the customer to update: `);
    let newName = prompt(`What is the customer's name: (leave blank to skip)`);
    let newAgeInput = prompt(`What is the customer's age: (leave blank to skip)`);
    let updates = {};

    if (newName) {
    updates.name = newName;
    }

    if (newAgeInput) {
    let newAge = parseInt(newAgeInput, 10)
    console.log(customers)
    }

}

// if (newName) {
//     updates.name = newName;
// }

// if (newAgeInput) {
//     let newAge = parseInt(newAgeInput, 10)
//     console.log(customers)
// }

//Option 4: Deleting a customer




//Main Display Loop
function display() {
    console.log(`1. Create a customer`);
    console.log(`2. View all customers`);
    console.log(`3. Update a customer`);
    console.log(`4. Delete a customer`);
    console.log(`5. Quit`);
}

runCRM();