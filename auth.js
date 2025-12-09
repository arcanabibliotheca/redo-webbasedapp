//initialize supabase
//import { createClient } from 'npm:@supabase/supabase-js@2'
const{createClient} = window.supabase;
const supabaseURL = "https://ysqktepvfqbljkqqqsre.supabase.co\n";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJpeHZlanhvd255a3ZtZmpobnBmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU3ODE3NjEsImV4cCI6MjA3MTM1Nzc2MX0.lSwPSLgCdOeYD6eAkcznbQiBG-pe_bwqpJzwNSxQLlg";

supabase = createClient(supabaseURL, supabaseAnonKey);

//Login

const loginBtn= document.getElementById("loginBtn");
//console.log("I made it here");
//add the event listener to our button
loginBtn?.addEventListener("click", async () => {
    //grab info from login page and store it
    //console.log("login clicked")
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    //send info to supabase to authenticate
    const {error, session} = await supabase.auth.signInWithPassword({email, password});//sepa or supabas
    //print out error message or navigate to display info
if(error){
    document.getElementById("error-msg").textContent = error.message;
}else{
    window.location.href='display.html';
    }
});

//signup
const signupBtn = document.getElementById("signup-btn");
//add the click listener to the signup button
signupBtn?.addEventListener("click", async () => {
    //grab all the info from the signup page and store it
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const firstName = document.getElementById("first-name").value;//is there a dash in it?
    const lastName = document.getElementById("last-name").value;
    const city = document.getElementById("city").value;

    const{signupError, user} = await supabase.auth.signUp({email, password});
    //console log the error
    if(signupError){
        document.getElementById("error-msg").textContent = signupError.message;
    }else{
        const{insertError} = await supabse.from('My App Info').insert([{
            first_name : firstName, last_name : lastName, city : city, email : email
        }]);
        if(insertError){
            document.getElementById("error-msg").textContent = insertError.message;
        }else{
            window.location.href='index.html';//kill the whole thing and go back to index?
        }
    }
})
