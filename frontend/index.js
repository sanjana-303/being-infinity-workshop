var users = [
    {
        "name" : "red jhon",
        "gender" : "male",
        "image" : "john.png",
    },
    {
        "name" : "jane",
        "gender" : "female",
        "image" : "jane.png"
    },
];
var curId = 0;
function toggleuser(){
    curId = 1- curId;
    var username = document.getElementById("user-name");
    var usergender = document.getElementById("user-gender");
    var userimage = document.getElementById("user-image");

    username.innerHTML = users[curId].name;
    usergender.innerHTML = users[curId].gender;
    userimage.src = users[curId].image;

}
function randomuser(){
    fetch("https://randomuser.me/api/")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
    var username = document.getElementById("user-name");
    var usergender = document.getElementById("user-gender");
    var userimage = document.getElementById("user-image");

    username.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
    usergender.innerHTML = data.results[0].gender;
    userimage.src = data.results[0].picture.large;

    })
    .catch(function(err){
        console.log("Error: " + err);
    })

}