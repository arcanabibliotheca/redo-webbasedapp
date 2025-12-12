
const{createClient} = window.supabase;
const supabaseURL = "https://bixvejxownykvmfjhnpf.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJpeHZlanhvd255a3ZtZmpobnBmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU3ODE3NjEsImV4cCI6MjA3MTM1Nzc2MX0.lSwPSLgCdOeYD6eAkcznbQiBG-pe_bwqpJzwNSxQLlg";

supabase = createClient(supabaseURL, supabaseAnonKey);
//fetch and display user data
const profileDataDiv = document.getElementById("profile-data");
let session = null;

//get the current open session from supabase
async function getSession(){
    session = await supabase.auth.getSession();
    return session;
}

//callthe async get Session function

getSession().then(session => {//should have stuff here like the gray boxes
    console.log(session);
}).catch(error =>{
    console.log('Error fetching session : ', error);//error should be underlined...
});
//grabs current user and then gets out data from supabase
async function getUserProfile(users){
    const
        {data: {user}}= await supabase.auth.getUser();
        console.log('Auth Event: ', user);
        const{data: userProfile, error} = await supabase.from('My App Info').select('*').eq('id', users);
        console.log('Auth Event: ', userProfile);
        if(error){
            console.log('Error fetching user data: ', error);
            return null
        }
        return userProfile;
}

//get everything and put it on the page

async function fetchProfile(){
    const {data:userData, error: userErr} = await supabase.auth.getUser();
    if(userErr || !userData?.user){
        console.log('No active session or failed to get a user. ', userErr);
    }
    const userId = userData.user.id;//grabs unique user ID
    //console.log('Unique User ID: ', userId);
    const{data: userProfile, error} = await supabase
        .from('My App Info')
        .select('first_name, last_name, city, email')
        .eq('id', userId)
        .maybeSingle();
    if(userProfile){
        profileDataDiv.innerHTML = `<p><strong>First Name:</strong> ${userProfile.first_name ?? ''} </p>`+
            `<p><strong>City:</strong> ${userProfile.city ?? ''} </p>`+
            `<p><strong>Email:</strong> ${userProfile.email ?? ''} </p>`+
            `<p><strong>last_name:</strong> ${userProfile.last_name ??'' } </p>`;

    }else{
        profileDataDiv.innerHTML = '<p> Profile data not found. </p>';
    }
}

    fetchProfile().catch((error)=>{
    console.log(Error);
    })