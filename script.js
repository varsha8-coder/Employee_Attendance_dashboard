function addAttendance(){
    let id=document.getElementById("empId").value;
    let name=document.getElementById("empName").value;
    let department=document.getElementById("department").value;
    let working=parseInt(document.getElementById("workingDays").value);
    let present=parseInt(document.getElementById("presentDays").value);
    let leave=parseInt(document.getElementById("leaveDays").value);
    if(id=="" || name=="" || department=="" ||
       (working) || (present) || (leave))
    {
        alert("Please fill all fields.");
        return;
    }
    if(present>working){
        alert("Present Days cannot be greater than Working Days.");
        return;
    }
    if(leave>working){
        alert("Leave Days cannot be greater than Working Days.");
        return;
    }
    let attendance=((present/working)*100).toFixed(2);
    let status="";
    let className="";
    if(attendance>=90){
        status="Excellent";
        className="excellent";
    }
    else if(attendance>=75){
        status="Good";
        className="good";
    }
    else if(attendance>=50){
        status="Average";
        className="average";
    }
    else{
        status="Poor";
        className="poor";
    }
    let row="<tr>";
    row+="<td>"+id+"</td>";
    row+="<td>"+name+"</td>";
    row+="<td>"+department+"</td>";
    row+="<td>"+working+"</td>";
    row+="<td>"+present+"</td>";
    row+="<td>"+leave+"</td>";
    row+="<td>"+attendance+"%</td>";
    row+='<td><span class="'+className+'">'+status+"</span></td>";
    row+="</tr>";
    document.getElementById("tableBody").innerHTML+=row;
    document.getElementById("empId").value="";
    document.getElementById("empName").value="";
    document.getElementById("department").value="";
    document.getElementById("workingDays").value="";
    document.getElementById("presentDays").value="";
    document.getElementById("leaveDays").value="";

}