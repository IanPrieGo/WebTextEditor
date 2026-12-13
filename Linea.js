class Linea{
    constructor(position, content, parent){
		// this.parentEditor = parent;
        // this.position = position;
        this.content = "";
        if (content != undefined){
            this.content = content
        }
    }

    updatePosition(newPos){
        this.position =  newPos;
    }

    getSize(){
        return this.content.length
    }
    
    toHTML(){
        let finalContent = this.content;
        let mod = "";

        // if (this.parentEditor.currentLineIndex == this.position){
            // mod = `id="currentLine"`;
        // }

        // if (this.position == this.parentEditor.currentLineIndex){
            // finalContent+= `<div class="ghostChar" id="cursorHolder">[]</div>`
        // }

        return `<div class="line" ${mod}> ${finalContent}  </div>`
    }

    toString(){
        return `Line  { position: ${this.position}, content: ${this.content}, size ${this.getSize()} }`
    }
}