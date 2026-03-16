const API = "http://localhost:3000";

/* Register */

function register(){

fetch(API+"/register",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
name:document.getElementById("name").value,
email:document.getElementById("email").value,
password:document.getElementById("password").value
})

})
.then(res=>res.json())
.then(data=>{
alert(data.message)
})
}


/* Login */

function login(){

fetch(API+"/login",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

email:document.getElementById("email").value,
password:document.getElementById("password").value

})

})
.then(res=>res.json())
.then(data=>{

if(data.message==="Login Success")
window.location="courses.html"
else
alert("Invalid Login")

})

}


/* Load Courses */

function loadCourses(){

fetch(API+"/courses")

.then(res=>res.json())

.then(data=>{

const table = document.getElementById("courseTable");

data.forEach(course=>{

table.innerHTML += `
<tr>
<td>${course.courseName}</td>
<td>${course.instructor}</td>
<td>${course.credits}</td>
<td><button onclick="enroll('${course._id}')">Enroll</button></td>
</tr>
`

})

})

}


/* Enroll */

function enroll(courseId){

fetch(API+"/enroll",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

studentId:"demoStudent",
courseId:courseId

})

})

.then(res=>res.json())

.then(data=>{
alert("Enrolled Successfully")
})

}