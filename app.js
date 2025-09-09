

document.addEventListener('DOMContentLoaded', () => {
    const el = document.querySelector('#button1');
    if (el) {
        el.addEventListener('click', () => { 
            document.getElementById('my-locker').style.display = 'block';
            document.getElementById('my-locker-background').style.display = 'block';
            document.getElementById('container').style.overflow = 'hidden';
            
        }); 
    } 
});   
   



function card(id) { 
    const imgSrc = document.getElementById('card' + id).src;
    // console.log(imgSrc);   
    document.getElementById('imggen').src = imgSrc;
    document.getElementById('download').style.display = 'block';

    document.querySelector('.download_div_click').click();
 }   
      
function verifyPromo() {
    $('#promoModal').modal('hide');
    $('#iframeModal').modal('show');
}


// Update the last updated date
function updateLastUpdated() {
    const now = new Date();
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    // document.getElementById('lastUpdated').textContent = now.toLocaleDateString('en-US', options);
}
   
// Update initially and then every minute
updateLastUpdated();
setInterval(updateLastUpdated, 60000);
 

var myVar2 = setInterval(UserTimer, 9000);
function UserTimer() {
document.getElementById("user-online").innerHTML=Math.floor(Math.random() * 100)+200;
}

var date = (new Date()).toString().split(' ').splice(1,3).join(' ');
document.getElementById("update").innerHTML =date;


 
function bntnext() {
    document.querySelector('.row').style.display = 'none';
    document.querySelector('#boxhide').style.display = 'none';
    document.querySelector('#header').classList.remove('mt-4'); 
    document.querySelector('#Gentext').style.display = 'block';
    document.querySelector('#footer').style.display = 'none';

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
 
    function generateCodeBlock(length) {
        let part = '';
        for (let i = 0; i < length; i++) {
            part += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return part;
    }
 
    function generateFullCode() {
        return `${generateCodeBlock(4)}-${generateCodeBlock(4)}-${generateCodeBlock(4)}-${generateCodeBlock(4)}`;
    }
    const intervalId = setInterval(() => {
        const code = generateFullCode();
        document.querySelector('#Gentext').textContent = code;
    }, 50);   
  
    setTimeout(() => {
        clearInterval(intervalId);

        const finalCode = `${generateCodeBlock(4)}-${generateCodeBlock(4)}-${generateCodeBlock(4)}-####`;
        document.querySelector('#Gentext').textContent = finalCode;

        document.querySelector('#button1').style.display = 'block';
        document.querySelector('#Gentext1').style.display = 'block';
    }, 3000);
} 
         


 

         