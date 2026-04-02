function scrollToProjects() {
    document.getElementById("projects").scrollIntoView({
        behavior: "smooth"
    });
}
function validateform(){
    var name=document.getElementById('name').value;
    var email=document.getElementById('email').value;
    var message=document.getElementById('message').value;

      if(name===""|| email===""|| message===""){
        alert("fill all fields")
        return false;
      }
   
      if(email.indexof("@")===-1 || email.indexof(".")===-1){
        alert("please enter a valied email")
        return false;
      }
       return true;
    }