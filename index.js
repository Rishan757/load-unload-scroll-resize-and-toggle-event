

// load
// unload
// resize
// scroll
// toggle


window.addEventListener("load",function(){
    console.log("load");
});

window.addEventListener("scroll",function(){
    console.log("scroll");
});

window.addEventListener("resize",function(){
     const height = window.outerHeight;
     const width = window.outerWidth;

     console.log(`height: ${height}, width: ${width}`);
});

let details = document.querySelector("details");
details.addEventListener("toggle",function(e){
    // console.log("toggle");

    console.log(e.target.open);
});

