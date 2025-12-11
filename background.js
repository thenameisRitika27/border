function change(){
    let colors = ["green","red","blue","yellow","pink","purple"];

    let c = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = c;
}