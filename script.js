
const numbers = [45, 67, 89, 12, 56, 90, 33, 48];

function loadData(){
    arrayElements.innerHTML = ``;
    // for(i = 0; i < numbers.length; i++)
    //     arrayElements.innerHTML += ${numbers[i]}, ;

    //map()
    numbers.map((ele)=>{arrayElements.innerHTML += ${ele}, ;});
}