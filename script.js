console.log("Hello World")
console.error("This is an Error")
console.warn("This is a warning")
//alert("This is an alert")
document.writeln("Welcome to javascript")

const pi=3.1412
console.log(typeof(pi))
console.log(pi)

var myName
myName="Gowry"
let profession="Trainer"
 profession="prof trainer"

 console.log(myName)
 console.log(profession)
console.log(100/4)

let a=2;
a+=3
console.log(a)

let flag=true
let flag1=false
console.log(flag || flag1)
console.log(flag && flag1)

console.log(flag==flag1)

let c=10

let d="10"
console.log(c==d)

console.log(c===d)

let time=new Date().getHours()
console.log(time)
if(time<12)
{console.log("Good Morning")}
else if(time<17 && time>=12)
{
    console.log("Good Afternoon")
}
else if(time<20 && time>=17)
{
    console.log("Good Evening")
}
else
{
    console.log("Good night")
}
let sum=0
for(let i=0;i<=10;i++)
{
    if(i%2==0)
    {
    sum+=i
    }
}
console.log(sum)

let student ={
    name:"Gowry",
    age:19,
    Hobby:"sleeping"
}
console.log(student)
let seasons=['winter','summer','spring','spring','autumn']
console.log(seasons)
console.log(seasons.length)
console.log(seasons[1])

for (let i=0;i<3;i++)
{
    console.log(seasons[i])
}

function SUM()
{
    let sum=0
for(let i=0;i<=10;i++)
{
    if(i%2==0)
    {
    sum+=i
    }
}
console.log(sum)
}

SUM()

function elig(age)
{
    if(age>=18)
    {return 'eligible'}
    else
    {
        return 'Not Eligibele'
    }
}
let age=19

console.log(elig(age))

const employees=[{name:"devi",age:20},{name:"jishnu",age:20},{name:"Jo",age:20},{name:"Gowry"}]
//employees.forEach(display)
function display(val)
{
    console.log(val+5)
}

let numbers=[10,20,30,40,50]

numbers.forEach(display)
//Arrowfunction
// function add(a,b)
// {
//     return a+b
// }
const add=(a,b)=>a+b
console.log(add(5,10))


const evensum=(val)=>
{
    let sum=0
    for(let i=0;i<=val;i++)
    {
        if(i%2==0)
        {
        sum+=i
        }
    }
    return sum
}
console.log(evensum(10))
function Hello()
{
document.getElementById("demo").innerHTML="<b>Hello World</b>"
}

const x=document.getElementsByClassName("intro")
document.getElementById("demo").innerHTML='THE 1ST PARAGRAPH OF INNERHTML IS'+x[0].innerHTML

function displaydate()
{
    document.getElementById("demo").innerHTML=Date()
}