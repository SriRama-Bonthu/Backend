function userDetails(userId,callback){
    console.log("User Details with userId:",userId);
    callback("23A91A0578");
}
function userSubjects(userRollNo,callback){
    console.log("User Roll number:",userRollNo);
    callback("OOPS-JAVA");
}
function userMarks(subjectId,callback){
    console.log("Subject Id:",subjectId);
    callback("75/100");
}
function userGrade(marks){
    console.log("User Marks:",marks);
}
userDetails("U1",function(userRollNo){
    userSubjects(userRollNo,function(subjectId){
        userMarks(subjectId,function(marks){
            userGrade(marks);
        })
    })
})