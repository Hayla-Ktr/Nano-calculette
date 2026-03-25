const playerAlias="Alyah";
const sessionSeed=28;

//on récupére les boutons
const allBtns = document.querySelectorAll(".op-Btn")

//addEventListener - click
//forEach
allBtns.forEach(function(button)){
    button.addEventListener('click', function){
        const typeButton = button.textContent;
        console.log('click détecté')
        
    }
}
//les deux valeurs sont lues au moment du clic
const firstNumber = document.getElementById('firstNumber');
const seondNumber = document.getElementById('secondNumber');
