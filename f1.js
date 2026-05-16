

const hexbtn = document.querySelector("#hex")
let randomColor =() => {
    let val = "123456789abcdef"
    let hash = "#"

    for(i=0;i<6;i++){
        let randomCh = val[Math.floor(Math.random()*val.length)]
        hash=hash+randomCh
        hexbtn.innerHTML=hash
    }
    document.body.style.backgroundColor=hash
}
hexbtn.addEventListener("click",randomColor)


