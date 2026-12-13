let Label1;
let Editor;

document.addEventListener("DOMContentLoaded", (e) => {
    Label1 = document.getElementById("label1");
	
    Editor = new EDITOR(
		document.getElementById("editor"),
		document.getElementById("linesColumn"),
		document.getElementById("numsColumn")
	);    


    Editor.addLine("Falta añadir mejores controles para el cursor, y mejor sistema para localizar en el editor");

    console.log(Editor)

    Editor.update();

    let elements = [
            "<p>Current line index: " + Editor.currentLineIndex + "</p>",
            "<p>Current Lines: " + Editor.lines.length + "</p>",
            "<p>GLOBAL Cursor Position: " + Editor.globalCursorPosition +"</p>",
            "<p>LOCAL Cursor Position: " + Editor.localCursorPosition +"</p>"
        ]
    Label1.innerHTML=elements.join("");
    for (let line of Editor.lines){
        Label1.innerHTML += "<h1>" + line + "</h1>"
    }

});

// document.addEventListener("click", (e) => {
    // console.log(e.target.id)

    // if (clickOnEditor(e) && !Editor.isSelected){
        // Editor.isSelected = true;
        // Editor.style.borderColor = "rgb(224, 96, 96)";
        // // console.log(Editor.isSelected);
    // } 
    // else if (!clickOnEditor(e) && Editor.isSelected){
        // Editor.isSelected = false;
        // Editor.style.borderColor = "transparent";
        // // console.log(Editor.isSelected);
    // }
// });

function clickOnEditor(e){
    return (
        e.target.id == "editor" || 
        e.target.className == "line" ||
        e.target.id == "linesColumn" ||
        e.target.id == "numsColumn"
    )
}

// navigator.clipboard.readText().
//     then((e)=>{
//         console.log("xd", e);
//     });

document.addEventListener("keydown", (e) => {
    // if ((e.key <= 'z' && e.key >= 'a')||(e.key <= 'Z' && e.key >= 'A'))console.log("Letra!");
    console.log(e.key, e);
    
    e.preventDefault();
    
    if(Editor.isSelected){
        
        Editor.linesColumn.innerHTML = '';
        Editor.numsColumn.innerHTML = '';
        switch(e.key){
            case "Enter":
                Editor.addLine()
				console.log("El Pipe");
                break;
            case "Backspace":
                Editor.erase()
                break;
            case "CapsLock":
            case "Shift":
            case "Control":
            case "Meta":
                //IGNORE
                break;
            case "ArrowLeft":
            case "ArrowRight":
            case "ArrowUp":
            case "ArrowDown":
                Editor.moveCursor(e.key);
                break;
            case "Tab":
                Editor.write("   ")
                break;
            case " ":
                Editor.write(" ")
                break;
            default:
               Editor.write(e.key)

                break;
        }

        
        Editor.update();


    let elements = [
            "<p>Current line index: " + Editor.currentLineIndex + "</p>",
            "<p>Current Lines: " + Editor.lines.length + "</p>",
            "<p>GLOBAL Cursor Position: " + Editor.globalCursorPosition +"</p>",
            "<p>LOCAL Cursor Position: " + Editor.localCursorPosition +"</p>"
        ]
    Label1.innerHTML=elements.join("");
    for (let line of Editor.lines){
        Label1.innerHTML += "<h1>" + line + "</h1>"
    }
        
    }

});





