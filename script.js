let addToDoButton = document.getElementById('addToDo');
let toDoContainer = document.getElementById('toDoContainer'); // T majuscule
let inputField = document.getElementById('inputField');

addToDoButton.onclick = function(){
    //Vérifier que l'input n'est pas vide
    if(inputField.value != ""){
        //si l'input n'est pas vide, crée un paragraphe 
        let paragraph = document.createElement('p');
        
        //Valorisé ce paragraphe avec le contenu de l'input 
        paragraph.innerText = inputField.value;
        
        //Stylisé le paragraphe
        paragraph.classList.add("paragraphe_style"); // classList avec L majuscule
        
        //Insérer le paragraphe dans l'élement toDoContainer
        toDoContainer.appendChild(paragraph);
        
        //vidé l'input quand le paragraphe est ajouté
        inputField.value = "";
        
        //Barrer le paragraphe quand on clique dessus
        paragraph.addEventListener('click', function(){
            paragraph.classList.add('paragraph_click')
        })
        
        //Supprimer la tâche quand on double clik sur la tâche
        paragraph.addEventListener('dblclick', function(){
            paragraph.remove()
        })
    }
}
