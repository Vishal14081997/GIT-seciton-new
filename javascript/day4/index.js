// dom -->> document object model 

// console.log(window.document);

// alert("please login")

let mayDiv = document.getElementById("container")
console.log(mayDiv);
mayDiv.style.height= "200px"
mayDiv.style.width= "200px"
mayDiv.style.background= "green"
mayDiv.style.borderRadius = "10px"

// mayDiv.className = "item"
// mayDiv.id = "box"

// console.log(mayDiv.getAttribute("id"));
// console.log(mayDiv.getAttribute("class"));

// mayDiv.setAttribute("id" , "boxId")
// mayDiv.setAttribute("class" , "classbox")
// mayDiv.setAttribute("style" , "height: 100px; width: 100px; background: green; border-radius: 10px;")

// innerHtml , innerText , textContent

let mainDiv = document.getElementById("main-box")
console.log(mainDiv.innerHTML);
console.log(mainDiv.innerText);
console.log(mainDiv.textContent);

document.getElementById("inputName").innerHTML= " <input type='text 'placeholder='enter your name'>"