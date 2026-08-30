function changeElement(){
    const text = document.querySelector(".p1")
    const img = document.querySelector(".pls")
    const im = document.querySelector(".min")

    if(img.style.display !== "none"){     
        text.innerHTML = "Frontend Mentor offers realistic coding challenges to help developers improve their frontend coding skills with projects in HTML, CSS, and JavaScript. It's suitable for all levels and ideal for portfolio building."
        text.style.color = "gray"
        text.style.fontSize = "11px"
        
        img.style.display = "none"
        im.style.display = "block"
    }
    else{
        text.innerHTML = "What is Frontend Mentor, and how will it help me?"
        text.style.color = "black"
        text.style.fontSize = "12px"

        img.style.display = "block"
        im.style.display = "none"
    }
}


function changeElement2(){
    const tex = document.querySelector(".p2")
    const im = document.querySelector(".pl")
    const i = document.querySelector(".mi")

    if(im.style.display !== "none"){     
        tex.innerHTML = "Yes Frontend Mentor offers both free and premium codind challenges, with the free option providing access to a range of projects suitable for all skill levels"
        tex.style.color = "gray"
        tex.style.fontSize = "11px"
        
        im.style.display = "none"
        i.style.display = "block"
    }
    else{
        tex.innerHTML = " Is Frontend Mentor free?"
        tex.style.color = "black"
        tex.style.fontSize = "12px"

        im.style.display = "block"
        i.style.display = "none"
    }
}

function changeElement3(){
    const t = document.querySelector(".p3")
    const a = document.querySelector(".f")
    const b = document.querySelector(".d")

    if(a.style.display !== "none"){     
        t.innerHTML = "Yes, you can use projects completed on Frontend Mentor in your portfolio. It's an excellent way to showcase your skills to potential employers!"
        t.style.color = "gray"
        t.style.fontSize = "11px"
        
        a.style.display = "none"
        b.style.display = "block"
    }
    else{
        t.innerHTML = "Can I use Frontend Mentor projects in my portfolio?"
        t.style.color = "black"
        t.style.fontSize = "12px"

        a.style.display = "block"
        b.style.display = "none"
    }
}

function changeElement4(){
    const te = document.querySelector(".p4")
    const i = document.querySelector(".p")
    const a = document.querySelector(".m")

    if(i.style.display !== "none"){     
        te.innerHTML = "The best place to get help is inside Frontend Mentor's Discord community. There's a help channel where you can ask questions and seek support from other community members."
        te.style.color = "gray"
        te.style.fontSize = "11px"
        
        i.style.display = "none"
        a.style.display = "block"
    }
    else{
        te.innerHTML = "How can I get help if I'm stuck on a Frontend Mentor challenge?"
        te.style.color = "black"
        te.style.fontSize = "12px"

        i.style.display = "block"
        a.style.display = "none"
    }
}