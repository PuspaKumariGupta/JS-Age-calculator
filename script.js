let userInput=document.getElementById('date');
userInput.max=new Date().toISOString().split("T")[0];

function calAge(){
    let birthDate=new Date(userInput.value);

    let d1=birthDate.getDate();
    let m1=birthDate.getMonth();
    let y1=birthDate.getFullYear();

    let today=new Date();
    
    let d2=today.getDate();
    let m2=today.getMonth();
    let y2=today.getFullYear();

    let d3,m3,y3;

    let result=document.getElementById('result');
    

    y3=y2-y1;

    if(m2>=m1){
        m3=m2-m1;
    }else{
        y3--;
        m3=12+m2-m1;
    }

    if(d2>=d1){
        d3=d2-d1;
    }else{
        m3--;
        d3= getDaysInMonth(y1,m1) + d2 -d1;
    }
    if(m3<0){
        m3=11;
        y3--;
    }
    

    function getDaysInMonth(year,month){
        return new Date(year,month,0).getDate();

    }

    result.innerHTML=`Your Age is  <span>${y3}</span> years, <span>${m3}</span> months and <span>${d3}</span> days.` ;



let gen = document.getElementById("gen");

// Generation Alpha (2013-2025+)
if (y1 >= 2013) {
    gen.innerHTML = "Generation Alpha (2013-2025+)<br>" +
                    "• Born completely in 21st century<br>" +
                    "• AI, smartphones, tablets from birth<br>" +
                    "• Currently: 0-11 years old";
}
// Generation Z (1997-2012)
else if (y1 >= 1997 && y1 <= 2012) {
    gen.innerHTML = "Generation Z (1997-2012)<br>" +
                    "• True digital natives (born with internet)<br>" +
                    "• TikTok, climate activism, mental health awareness<br>" +
                    "• Currently: 12-27 years old";
}
// Millennials / Gen Y (1981-1996)
else if (y1 >= 1981 && y1 <= 1996) {
    gen.innerHTML = "Millennials / Gen Y (1981-1996)<br>" +
                    "• Came of age around Y2K and 9/11<br>" +
                    "• Digital natives, social media rise<br>" +
                    "• Currently: 28-43 years old";
}
// Generation X (1965-1980) - FIXED THE CONDITION
else if (y1 >= 1965 && y1 <= 1980) {
    gen.innerHTML = "Generation X (1965-1980)<br>" +
                    "• Latchkey kids - first with dual-income parents<br>" +
                    "• Grunge, hip-hop, personal computers<br>" +
                    "• Currently: 44-59 years old";
}
// Baby Boomers (1946-1964)
else if (y1 >= 1946 && y1 <= 1964) {
    gen.innerHTML = "Baby Boomers (1946-1964)<br>" +
                    "• Post-WWII baby boom<br>" +
                    "• Civil rights movement, Vietnam War<br>" +
                    "• Currently: 60-78 years old";
}
// Silent Generation (1928-1945)
else if (y1 >= 1928 && y1 <= 1945) {
    gen.innerHTML = "Silent Generation (1928-1945)<br>" +
                    "• Born during Great Depression/WWII<br>" +
                    "• Known for conformity, traditional values<br>" +
                    "• Currently: 79-96 years old";
}
// Greatest Generation (1901-1927)
else if (y1 >= 1901 && y1 <= 1927) {
    gen.innerHTML = "Greatest Generation (1901-1927)<br>" +
                    "• Lived through Great Depression, fought in WWII<br>" +
                    "• Also called 'G.I. Generation'<br>" +
                    "• Currently: 97+ years old";
}
else {
    gen.innerHTML = "Time traveler detected! 🚀<br>" +
                    "You're from before 1901 or after 2025!";
}
}