const { jsx } = require("react/jsx-runtime");

console.log("hello")

     function addStudents(){
            console.log(addStudents)

           let key=  document.getElementById("key").value;
           let student={

            id:document.getElementById("id").value,
            name:document.getElementById("Name").value,
            eamil:document.getElementById("Email").value,
            phone:document.getElementById("phone").value,
            course:document.getElementById("course").value,
           }

            let data = localStorage.getItem(key)




           
            if(data==null){

            let arr=[]
            arr.push(student)
            localStorage.setItem(key,JSON.stringify(arr))


            }
            else{
let arr = JSON.parse(data)
            

            }

            alert("submited")




            document.getElementById("key").value


        }