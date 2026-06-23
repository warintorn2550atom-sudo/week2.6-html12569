//Odject/array Destructuring
const student = {
    firetName: "John",
    age; 18,
    grade: 'A',
    info: {
        department: "IT"
        college:"Trattc",
    },
    fruit; [
        "Apple","Banan","Orange",
    ]
};

const { fistName, age,info:{ department } , fruit: [first,second] } = student;
console.log(firstName);
console.log(age);
console.log(department);
console.log(first);
