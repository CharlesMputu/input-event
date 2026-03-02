document.addEventListener("DOMContentLoaded", ()=>{

    const form = document.querySelector(".form")

    
    form.querySelector(".username").addEventListener("input", (e)=>{

            const value = e.target.value

            if(value.length > 0){
                form.querySelector(".output").innerHTML = `<p class="weight">${value}</p>`
            }else[
                form.querySelector(".output").innerHTML = `<p>Vos saisis s'afficheront ici</p>`
            ]


            return
         
    })
    

    form.addEventListener("submit", (e)=> e.preventDefault())


})