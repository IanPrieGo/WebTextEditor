class EDITOR{
	constructor(HTMLTag, lc, nc){
		this.HTML = HTMLTag;
		this.linesColumn = lc;
		this.numsColumn = nc;
		
		this.lines = [];
		this.isSelected = true;
		
		this.currentLineIndex = -1;
		this.globalCursorPosition = this.getTotalLinesSize();
		this.localCursorPosition = this.getTotalLinesSize();
	}
	
	addLine(content){
		this.localCursorPosition = 0;
		//let Content = (content == undefined) ? "" : content;
		
		
		this.currentLineIndex++;
		this.globalCursorPosition++;
		this.localCursorPosition++;
		
		this.lines.splice(this.currentLineIndex+1, 0, new Linea(this.currentLineIndex+1));
		if (content != undefined){
			// console.log(content);
			this.write(content);
		}
		
		
		
	}

	removeLine(){
		this.lines.splice(this.currentLineIndex, 1);

		this.currentLineIndex--;
		this.globalCursorPosition--;
		this.localCursorPosition--;

	}
	
	getCurrentLine(){
		return this.lines[this.currentLineIndex];
	}

	write(chars, position){
		const charLimit = 30;
		
		for (let c of chars){
			console.log(this.lines);
			if (this.lines.length == 0) {
				this.addLine();
			} else if (this.getCurrentLine().content.length >= charLimit) {
				this.addLine();
			}
			this.getCurrentLine().content+=c;
			console.log(this.getCurrentLine().content.length)
		}
		
		this.globalCursorPosition += chars.length
		this.localCursorPosition+= chars.length
	}

	erase(chars, start, end){
		// if there are only 1 or 0 lines, abort
		if (this.lines.length < 1) return; 
		// if we're at the las last existing line, and it is empty, abort
		if (this.lines.length == 1 && this.getCurrentLine().content == 0) return;
		
		let lineContent = this.lines[this.currentLineIndex].content;
		if (this.lines[this.currentLineIndex].content.length < 1){
			this.removeLine();
			this.localCursorPosition = this.lines[this.currentLineIndex].content.length;
			console.log("Line Erased Succesfully");
		} else {
			this.lines[this.currentLineIndex].content = this.lines[this.currentLineIndex].content.slice(0,this.lines[this.currentLineIndex].content.length-1)
			this.localCursorPosition--;
		}
		this.globalCursorPosition--;
		
	}


	moveCursor(direction){
		// if ((this.currentLineIndex + moveY) > -1) return;
		// if (this.lines.length < (this.currentLineIndex + moveY)) return;
		let moveX = (direction == "ArrowRight") - (direction == "ArrowLeft");
		let moveY = (direction == "ArrowDown") - (direction == "ArrowUp");
		
		// const atBot = this.lines.length > (this.currentLineIndex + moveY);
		// const atTop = (this.currentLineIndex + moveY) > -1;
		
		const atBot = this.currentLineIndex >= (this.lines.length - 1);
		const atTop = this.currentLineIndex <= 0;
		const isAtEdge =  atTop || atBot;

		if (true){
			this.globalCursorPosition += (this.lines[this.currentLineIndex].content.length) * moveY;
			this.currentLineIndex += moveY;
			this.localCursorPosition = this.lines[this.currentLineIndex].content.length;
		} else {
			console.log(
				this.lines.length
				,this.currentLineIndex + moveY
				,this.lines.length < (this.currentLineIndex + moveY)
			);
		}
	
	}


	getTotalLinesSize(){
		let finalSize = 0;
		for (line of this.lines){
			finalSize += line.getSize();
		}
		return finalSize
	}
	
	update(){
       let i = 0;
        for(let line of this.lines){
            line.updatePosition(i);
            if (line instanceof Linea){
                this.linesColumn.innerHTML += line.toHTML();
                this.numsColumn.innerHTML += `<p class="number">${i}</p>`
            }
            i++;
        }
}
	
}



