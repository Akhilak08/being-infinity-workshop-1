alert("hello from Akhila");
var users=[
    {
        "name": "Noor",
        "gender": "Male",
        "image": "john.png"
    },
    {
        "name": "Aarushi",
        "gender": "Female",
        "image": "jane.png"
    }
]
var curID=0;

function toggleuser(){
    curID=(curID+1)%users.length;
    var userImage=document.getElementById("user-image");
    var userName=document.getElementById("user-name");
    var userGender=document.getElementById("user-gender");

    userImage.src=users[curID].image;
    userName.innerHTML=users[curID].name;
    userGender.innerHTML=users[curID].gender;
}
function randomuser(){
    fetch("https://randomuser.me/api/")
       .then(function(response){
              return response.json();
       })
       .then(function(data){
            var userImage=document.getElementById("user-image");
            var userName=document.getElementById("user-name");
            var userGender=document.getElementById("user-gender");

            userImage.src=data.results[0].picture.large;
            userName.innerHTML=data.results[0].name.first+" "+data.results[0].name.last;
            userGender.innerHTML=data.results[0].gender;
       })
       .catch(function(error){
            console.log(error);
       })
}
function myrandomuser(){
    fetch("/api/users/randomuser")
       .then(function(response){
              return response.json();
       })
       .then(function(data){
            var userImage=document.getElementById("user-image");
            var userName=document.getElementById("user-name");
            var userGender=document.getElementById("user-gender");

            userImage.src=data.image;
            userName.innerHTML=data.name;
            userGender.innerHTML=data.gender;
       })
       .catch(function(error){
            console.log(error);
       })
}