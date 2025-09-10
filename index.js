
const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];


let pwdOneEl = document.getElementById("pwdOne")
let pwdTwoEl = document.getElementById("pwdTwo")

function generatePwd() {
let randomIndex =0 
pwdOneEl.textContent=""
pwdTwoEl.textContent=""

  for(let i=0; i< 10; i++)
  {
    randomIndex = getRandomNumber()
    pwdOneEl.textContent += characters[randomIndex] 
  }

  for(let i=0; i< 10; i++)
  {
    randomIndex = getRandomNumber()
    pwdTwoEl.textContent += characters[randomIndex] 
  }


}

function getRandomNumber(){

  return Math.floor(Math.random() * characters.length)

}