function userDetails(id){
    return new Promise((resolve,reject)=>{
        resolve("23A91A0578")
    })
}
function userSubjects(userRoll){
    return new Promise((resolve,reject)=>{
        resolve("OOPS-JAVA");
    })
}
function userMarks(subjectId){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
        resolve("65/100");
        },2000);
    })
}
function userGrade(marks){
    return new Promise((resolve,reject)=>{
        console.log("Done");
        resolve("Success");
    })
}

const myFun =async()=>{
    console.log(userDetails("U10"));
    console.log(userSubjects);
    console.log(await userMarks());
    console.log(userGrade());

}
myFun();