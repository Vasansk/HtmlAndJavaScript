  let heading = document.getElementById("title");
  //heading.textContent = "Welcome Vasan!";

  heading.style.color = "red";

  heading.textContent = "Welcome Vasan!";

  heading.innerHTML = "<span style='color:red'>Hello</span>";

  let btn1 = document.getElementById("btn");

  console.log(btn1);

  btn1.addEventListener("click",()=>{
    alert("Button clicked");
  })

