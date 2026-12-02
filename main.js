let moodRegister = ' انشاء حساب';

let  pageTemplates = {
    login:`
        <input required type="email" name="email" id="email" placeholder="Enter the email">
        <input required type="number" name="numberphone" id="numberphone" placeholder="Enter the numberphone">
    `,
    register:`
   
                    <div class="form-group">
                        <label for="role">انا من </label>
                        <select name="role" id="role" required onchange="getUserRole(this.value)" >
                            <option value="" disabled selected>اختار الدور الوظيفي</option>
                            <option value="student">student</option>
                            <option value="doctor">doctor</option>
                            <option value="ta">معيد</option>
                            <option value="admin">admin</option>
                        </select>
                    </div>
                
               
                <div class="input">
                    <input required type="text" name="name" id="name" placeholder="Enter the fullname">
                    <input required type="number" name="numberID" id="numberID" placeholder="Enter the id">
                    <input required type="email" name="email" id="email" placeholder="Enter the email">
                    <input required type="number" name="numberphone" id="numberphone" placeholder="Enter the numberphone">

                </div>
                
    `,
    userRole:{
        student:`
        
               <div class="academicYear">
                  <label for="year">السنة الدراسية</label>
                  <select name="uniYear" id="year" required>
                      <option value="" disabled selected> اختار السنه </option>
                      <option value="year1">السنه الاولي</option>
                      <option value="year2"> السنه الثانيه</option>
                      <option value="year3"> السنه الثالثه</option>
                      <option value="year4">السنه الرابعه</option>
                  </select>
              </div>             
              <div class="section">
                  <label for="section">
                      اختار السكشن
                  </label>
                  <select name="fromSectio" id="section" required>
                      <option value="" disabled selected>اختار السكشن</option>
                      <option value="section1">section1</option>
                      <option value="section2">section2</option>
                      <option value="section3">section3</option>
                      <option value="section4">section4</option>
                      <option value="section5">section5</option>
                      <option value="section6">section6</option>
                  </select>
                  <select name="department" id="department" required>
                      <option value="" disabled selected> اختار القسم </option>
                      <option value="software">برمجه</option>
                      <option value="network">شبكات</option>
                      <option value="mech">ميكاترونكس</option>
                      <option value="energy">طاقه</opt
                  </select>
              </div>
                
        `,
        doctor:`
            
                <select name="department" id="department" required>
                    <option value="" disabled selected> اختار القسم المكلف بيه </option>
                    <option value="software">برمجه</option>
                    <option value="network">شبكات</option>
                    <option value="mech">ميكاترونكس</option>
                    <option value="energy">طاقه</option>
                </select>
                <div class="subject">
                    <input required type="text" name="subject" id="subject" placeholder="Enter the subject">
                </div>
                
        `,
        admin:`
        
         <select required name="admin" id="admin">
             <option value="admain">مشرف الاداره</option>
             <option value="studentAffaris">شؤن الطلاب </option>
         </select>
          
        `,
        
    },
    btnSubmit:`
      <button  type="submit" id="createAccount"> انشاء الحساب </button>
    `
}

function switchAuthMode(mode){

    if(mode == 'login'){
       document.getElementById('contentLogin').innerHTML= pageTemplates.login;
       document.getElementById('contentRegister').innerHTML = '';
       document.getElementById('contentUserRole').innerHTML='';
       moodRegister= 'تسجيل الدخول';
   
       
    }else{
      document.getElementById('contentRegister').innerHTML=pageTemplates.register;
      document.getElementById('contentLogin').innerHTML='';
       moodRegister= ' انشاء حساب'
   
    }
    submitButton();
}

function getUserRole(selectdValue){
    console.log(selectdValue);
if(selectdValue == 'student'){
         document.getElementById('contentUserRole').innerHTML=pageTemplates.userRole.student;
      }
      else if(selectdValue == 'doctor' || selectdValue == 'ta'){
         document.getElementById('contentUserRole').innerHTML=pageTemplates.userRole.doctor;
      }
      else{
            document.getElementById('contentUserRole').innerHTML=pageTemplates.userRole.admin;
      }
}
 
function submitButton(){  
    document.getElementById('subBtnAccount').innerHTML= pageTemplates.btnSubmit;
     let valueBtn = document.getElementById('createAccount');
    valueBtn.textContent= moodRegister;
}
submitButton();
document.getElementById('register').onclick();

