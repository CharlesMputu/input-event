document.addEventListener("DOMContentLoaded", ()=>{

    const form = document.querySelector(".form")

    
      form.querySelector(".username").addEventListener("input", (e)=>{

            const value = e.target.value

            if(value.length > 0){
                e.target.setAttribute("maxlength", 20)
                form.querySelector(".output").innerHTML = `<p>${value}</p>`
            }else{
                e.target.removeAttribute("maxlength")
                form.querySelector(".output").innerHTML = `<p>Vos saisis s'afficheront ici</p>`
            }

    })

    form.addEventListener("submit", (e)=> e.preventDefault())



})