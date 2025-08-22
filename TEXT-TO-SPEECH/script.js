const text=document.getElementById("textconvert");
const convbtn=document.getElementById("btnchange");
convbtn.addEventListener('click',function(){
    const speechSyn=window.speechSynthesis;
    const enteredtext=text.value;
    const error=document.querySelector('.if_erroroccurs');
    if(!speechSyn.speaking&&!enteredtext.trim().length){
        error.textContent='Nothing to convert! Enter Text in the text area.';
    }
    if(!speechSyn.speaking&&enteredtext.trim().length){
        error.textContent="";
        const newMur=new SpeechSynthesisUtterance(enteredtext);
        speechSyn.speak(newMur);
        convbtn.textContent="Sound is Playing...";
        newMur.onend=()=>{
            convbtn.textContent="Play Converted Sound";
        };

    }
    
}
);
