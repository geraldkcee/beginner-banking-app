// register for the form
// generate a randome $100 and display it in the balance;
// allow registered user to send and borrow money;
// unregistered user shouldnt send money;
//  allow people to subscribe to the email;

'use strict';
// Register the user first
const containerReg = document.querySelector('.reg-container');
const formParagraph = document.querySelector('.form-para');

const form = document.querySelector('#form');

const nameElement = document.querySelector('#name')
const passwordElement = document.querySelector('#password')
const submitRegistrationForm = document.querySelector('.reg-creation');
 
// addEventListener to the btn
submitRegistrationForm && submitRegistrationForm.addEventListener('click', (e)=> {
    // add form submit default
    e.preventDefault();
    
    const registeredName = nameElement.value.trim();
    const registeredPassword = passwordElement.value.trim();

    if (!registeredName) {
        alert(`input your name`);
        return;
    } 
    else if(!registeredPassword){
        alert(`input your password`);
        return;
    }
    else{

        const user = {
            name: name,
            password: password,
            balance: 100
        };

        alert(`registration success and you have been gifted FREE $100`);


        nameElement.value = '';
    passwordElement.value = '';

        // store the user in localStorage
        localStorage.setItem('payswiftUser', JSON.stringify(user));

        setTimeout(() => {
            // wrap in the catch and error
            try {
              const  storedUser = localStorage.getItem('payswiftUser');
              JSON.parse(storedUser);
              window.location.href = "transfer.html";
    
            } catch (error) {
                console.error('error parsing user data', error.message);
                alert(`something went wrong while processing your data, please try again!`);
            }
        },1000);
    }      
});

// adding functionality to the transfer page
const welcomeMessageDisplay = document.querySelector('.welcome__message');
const transferContainer = document.querySelector('.transfer-container');
const balanceCard = document.querySelector('.balance');
const accountBalanceDisplay = document.querySelector('.account__balance');
const balanceHeadingH2 = document.querySelector('.balance__card'); 

// retrieve the user from localStorage
let user = localStorage.getItem('payswiftUser');
if (user) {
   	user = JSON.parse(user);
    if (user) {
      	welcomeMessageDisplay.textContent = `Welcome ${user.name}`;
      	balanceHeadingH2.textContent = `$${user.balance}`;
  	 } 
     else { //(!location.href.match(/register.html/)) {
      	window.location.href = "register.html";
  	}
}


// retrieving the data
// const user = JSON.parse(localStorage.getItem('payswiftUser'));
// if (user) {
//     console.log(`welcome ${user.name}. your balance is $${user.balance}`);
// }
// else{
//     window.location.href = "register.html";
// }