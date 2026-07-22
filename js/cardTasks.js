alert("Bienvenido");
function addCardTasks(){
    var nameCardTasks = window.prompt("Agregue el nombre de la tarea:");
    var textCardTasks = window.prompt("Agregue el texto de la tarea:");
    document.getElementById("addJavaScript").innerHTML += `
    <div id="center">
                <div id="cardTasks">
                    <div id="primero">
                        <h2 id="titleCardTasks">${nameCardTasks}</h2>
                        <button id="btnEliminarCardTasks" onclick="deleteCardTasks(this)">Eliminar</button>
                    </div>
                    <hr id="lineCard">
                    <div id="contenido">
                        <p id="textCardTasks">${textCardTasks}</p>
                    </div>
                </div>
            </div>
    `;
}
function deleteCardTasks(button){
    var cardTasks = button.parentNode.parentNode;
    cardTasks.remove();
}