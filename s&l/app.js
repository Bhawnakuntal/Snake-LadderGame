

let start=document.getElementById("start");
var player1=document.getElementById('player1');
var player2=document.getElementById('player2');
let dicebtn=document.getElementById('dicebtn');
let dice=document.getElementById('dice');
let activepawn=document.getElementById('activepawn')
let activepawn2=document.getElementById('activepawn2')
let statu=document.getElementById('status');
let winningpage=$('#winningpage');

// ------------ audios used ----------//

let music=new Audio('./audio/music.mp3')
let winSound = new Audio('./audio/wining.mp3')
let dicerolling= new Audio('./audio/rolling.mp3')
let snakebite= new Audio('./audio/snake.mp3')

// ---------------- arrays used -------------//

let p1one=[]
let p1six=[]
let p2one=[]
let p2six=[]
let psumarr=[];
let p2sumarr=[];

// --------------- winning page ----------- //

$('#winningpage').slideUp(0.01);

// --------------- background music --------//

// music.play();
$('#music').click(function(){
    if(music.duration>0 && !music.paused){
        music.pause();
    }
    else{
        music.play();
        music.loop=true
    }
})

// ------------------- play Again-----------------//

$('#playagain').click(function(){
    document.location.reload();
})

// ---------------- grid ------------------//

function grid(i){
    var div=document.createElement('div')
    document.getElementById('container').append(div)
    div.innerHTML=`<p>${i}</p><img src='./assets/player1.png'  id='coinone${i}' class='coin1'></img><img src="./assets/player2.png" id='cointwo${i}' class='coin2'></img>`
}

for(var i=100;i>=91;i--){grid(i)}
for(var i=81;i<=90;i++){grid(i)}
for(var i=80;i>=71;i--){grid(i)}
for(var i=61;i<=70;i++){grid(i)}
for(var i=60;i>=51;i--){grid(i)}
for(var i=41;i<=50;i++){grid(i)}
for(var i=40;i>=31;i--){grid(i)}
for(var i=21;i<=30;i++){grid(i)}
for(var i=20;i>=11;i--){grid(i)}
for(var i=1;i<=10;i++){grid(i)}

// -------------- coins ----------------//
$('.coin1').fadeOut(1)
$('.coin2').fadeOut(1)

// ------------------- motion ----------------//

let p1sum = 0
let p2sum = 0
    
    // ----------------- function for move ----------------//

function play(player, psum,num) {
    let sum
    let plad=0;
    let p2lad=0;
    let p1sumbeforelad=0

    let p2sumbeforelad=0
    let psnake=0;
    let p2snake=0;
    let p1sumbeforesnake=0
    let p2sumbeforesnake=0

    // ----------------- player 1 -------------------//

    if (psum == 'p1sum') {

        p1sum = p1sum + num

        if (p1sum > 100) {
            p1sum = p1sum - num
        }

        // ------------ ladder ------------//
        if (p1sum == 3) {
            p1sum = 23
            plad=1;
            p1sumbeforelad=3
        }
        if (p1sum == 10) {
            p1sum = 50
            plad=1
            p1sumbeforelad=10

        }
        if (p1sum == 28) {
            p1sum = 49
            plad=1;
            p1sumbeforelad=28

        }
        if (p1sum == 47) {
            p1sum = 73
            plad=1;
            p1sumbeforelad=47

        }
        if (p1sum == 65) {
            p1sum = 97
            plad=1;
            p1sumbeforelad=65
        }
        if (p1sum == 62) {
            p1sum = 82
            plad=1;
            p1sumbeforelad=62

        }

        // ------------- snakes------------- //
        
        if (p1sum == 96) {
            p1sum = 4
            psnake=1
            p1sumbeforesnake=96
        }
        if (p1sum == 98) {
            p1sum = 57
            psnake=1
            p1sumbeforesnake=98
        }
        if (p1sum == 92) {
            p1sum = 55
            psnake=1
            p1sumbeforesnake=92
        }
        if (p1sum == 40) {
            p1sum = 19
            psnake=1
            p1sumbeforesnake=40
        }
        if (p1sum == 46) {
            p1sum = 7
            psnake=1
            p1sumbeforesnake=46
        }
        if (p1sum == 32) {
            p1sum = 8
            psnake=1
            p1sumbeforesnake=32
        }
        if (p1sum == 36) {
            p1sum = 1
            psnake=1
            p1sumbeforesnake=36
        }
        if (p1sum == 74) {
            p1sum = 33
            psnake=1
            p1sumbeforesnake=74
        }
        if (p1sum == 61) {
            p1sum = 44
            psnake=1
            p1sumbeforesnake=61
        }

        sum = p1sum
        psumarr.push(sum);
        


    }
    
    // ----------------player 2----------------------- //

    if (psum == 'p2sum') {
        
        
        p2sum = p2sum + num

        if (p2sum > 100) {
            p2sum = p2sum - num
        }
        
        // ------------ ladder ------------//
        if (p2sum == 3) {
            p2sum = 23
            p2lad=1;
            p2sumbeforelad=3
        }
        if (p2sum == 10) {
            p2sum = 50
            p2lad=1
            p2sumbeforelad=10

        }
        if (p2sum == 28) {
            p2sum = 49
            p2lad=1;
            p2sumbeforelad=28

        }
        if (p2sum == 47) {
            p2sum = 73
            p2lad=1;
            p2sumbeforelad=47

        }
        if (p2sum == 65) {
            p2sum = 97
            p2lad=1;
            p2sumbeforelad=65
        }
        if (p2sum == 62) {
            p2sum = 82
            p2lad=1;
            p2sumbeforelad=62

        }

        // ------------- snakes------------- //
        
        if (p2sum == 96) {
            p2sum = 4
            p2snake=1
            p2sumbeforesnake=96
        }
        if (p2sum == 98) {
            p2sum = 57
            p2snake=1
            p2sumbeforesnake=98
        }
        if (p2sum == 92) {
            p2sum = 55
            p2snake=1
            p2sumbeforesnake=92
        }
        if (p2sum == 40) {
            p2sum = 19
            p2snake=1
            p2sumbeforesnake=40
        }
        if (p2sum == 46) {
            p2sum = 7
            p2snake=1
            p2sumbeforesnake=46
        }
        if (p2sum == 32) {
            p2sum = 8
            p2snake=1
            p2sumbeforesnake=32
        }
        if (p2sum == 36) {
            p2sum = 1
            p2snake=1
            p2sumbeforesnake=36
        }
        if (p2sum == 74) {
            p2sum = 33
            p2snake=1
            p2sumbeforesnake=74
        }
        if (p2sum == 61) {
            p2sum = 44
            p2snake=1
            p2sumbeforesnake=61
        }

        sum = p2sum
        p2sumarr.push(sum);

    }

    // -------------- if player 1 ---------------//

    if(player=='activepawn'){
        
        $(`#coinone${sum}`).fadeIn(500);
        var sumindex=psumarr.lastIndexOf(sum);
        $('#activepawn').fadeOut();

        // ------------- if won ------------//

        if (sum == 100) {
            statu.innerHTML=`<span>Hurray!</span>${player1.innerText} won the match`
            setTimeout(()=>{statu.innerText=''},1000)
            winSound.play();
            document.getElementById('winner').innerText=`${player1.innerText}`
            setTimeout(()=>{
                winningpage.slideDown('slow');
            },1000)
        }

        // ---------------if climed ladder --------------//

        if(( sum==97 || sum==73 || sum==82 || sum==49 || sum==50 || sum==23 ) && plad!=0){

            statu.innerHTML=`<span>whoo!</span>${player1.innerText} climbed a LAdder`
            setTimeout(()=>{statu.innerText=''},1000)
            for(var i=psumarr[sumindex-1]; i<=p1sumbeforelad; i++){
            
                $(`#coinone${i}`).fadeIn(500);
                $(`#coinone${i}`).fadeOut(550);
                $(`#coinone${sum}`).fadeIn(550);
            }
        }

        // ----------------- if got bitten by snakes --------------//

        else if((sum==1 || sum==4 || sum==7 || sum==8 || sum==33 || sum==55 || sum==44 || sum==57 || sum==19) && psnake!=0){

            statu.innerHTML=`<span>ouch!</span>${player1.innerText} got bitten by snake`
            setTimeout(()=>{statu.innerText=''},1000)
            snakebite.play()
            for(var i=psumarr[sumindex-1]; i<=p1sumbeforesnake; i++){
                    
                $(`#coinone${i}`).fadeIn(500);
                $(`#coinone${i}`).fadeOut(550);
                $(`#coinone${sum}`).fadeIn(550);
            }
        }
        
        // else if(sum==23 && plad!=0){
        //     $(`#coinone23`).fadeIn(500);

        // }
        
        // ------------------ normal motion ------------------//
        else{
        
        if(psumarr[sumindex-1]==undefined){

            for(var j=sum;j>=1;j--){
                $(`#coinone${j}`).fadeIn(500);
                if(j!=sum){
                $(`#coinone${j}`).fadeOut(550);}
            }
        }

        for(var i=psumarr[sumindex-1]; i<=sum; i++){
            
            $(`#coinone${i}`).fadeIn(500);
            $(`#coinone${i-1}`).fadeOut(550);
        }}
    }

    // ------------------ if player 2 ------------//

    if(player=='activepawn2'){

        $(`#cointwo${sum}`).fadeIn(500);
        var sumindex2=p2sumarr.indexOf(sum);
        $('#activepawn2').fadeOut()

        // --------------if won------------//

        if (sum == 100) {
            statu.innerHTML=`<span>hurry!</span>${player2.innerText} won the match`
            setTimeout(()=>{statu.innerText=''},1000)
            winSound.play();
            document.getElementById('winner').innerText=`${player2.innerText}`
            setTimeout(()=>{
                winningpage.slideDown('slow');
            },1000)
            
        }

        // ------------if climed ladder -------------//

        if(( sum==97 || sum==73 || sum==82 || sum==49 || sum==50 || sum==23 ) && p2lad!=0){
            statu.innerHTML=`<span>whoo!</span>${player2.innerText} climbed a LAdder`
            setTimeout(()=>{statu.innerText=''},1000)
            for(var i=p2sumarr[sumindex2-1]; i<=p2sumbeforelad; i++){
                
                $(`#cointwo${i}`).fadeIn(500);
                $(`#cointwo${i}`).fadeOut(550);
                $(`#cointwo${sum}`).fadeIn(550);
            }
        }

        // -------------if got bitten by snakes --------------//

        else if((sum==1 || sum==4 || sum==7 || sum==8 || sum==33 || sum==55 || sum==44 || sum==57 || sum==19) && p2snake!=0){

            statu.innerHTML=`<span>ouch!</span>${player1.innerText} got bitten by snake`
            setTimeout(()=>{statu.innerText=''},1000)
            snakebite.play()
            for(var i=p2sumarr[sumindex2-1]; i<=p2sumbeforesnake; i++){
                    
                $(`#cointwo${i}`).fadeIn(500);
                $(`#cointwo${i}`).fadeOut(550);
                $(`#cointwo${sum}`).fadeIn(550);
            }
        }

        // else if(sum==23 && p2lad != 0){
        //     $(`#cointwo23`).fadeIn(500);
        // }
        
        // ---------------- noraml flow ------------//

        else{
            if(p2sumarr[sumindex2-1]==undefined){
                for(var j=sum;j>=1;j--){
                    $(`#cointwo${j}`).fadeIn(500);
                    if(j!=sum){
                    $(`#cointwo${j}`).fadeOut(550);}
                }
            }
            for(var i=p2sumarr[sumindex2-1]; i<=sum; i++){
                $(`#cointwo${i}`).fadeIn(500);
                $(`#cointwo${i-1}`).fadeOut(500);
            }
        }
    }
}
// ---------------------- function ends --------------//

// -----------------------when start button clicked --------------//

$('#start').click(function(){
    console.log('button is clicked')

    // ----------promts value -----------//

    var promptPlayer1=prompt("Enter the Name of Player 1");
    player1.innerText= promptPlayer1;
    document.getElementById('p1').innerText= promptPlayer1;

    var promptPlayer2=prompt("Enter the Name of Player 2");
    player2.innerText= promptPlayer2; 
    document.getElementById('p2').innerText= promptPlayer2;

    var firstTurn=prompt("Who will Start?");
    if(firstTurn.toUpperCase()==player1.innerText){
        player1.classList.add('active');    
    }

    // ----------- first turn -----------//

    else if(firstTurn.toUpperCase()==player2.innerText){
        player2.classList.add('active');    
    }

    dicebtn.disabled=false;
    diceNum="";
    dice.style.opacity='1'
    dicebtn.style.opacity='1'
    $('.coin1').fadeOut(1)
    $('.coin2').fadeOut(1)
    start.style.opacity='0.6'
    start.disabled=true;
})

// -------------- for roll dice --------------//

document.getElementById('dicebtn').addEventListener('click',(function(){
    
    // ----------- dice sound ----------//

    dicerolling.play()

    // ----------- roll dice --------- //

    let diceNum= Math.floor(Math.random() * 6) + 1;
    if(diceNum=='1'){
        dice.style.backgroundImage='url(./assets/one.png)'
    }
    else if(diceNum=='2'){
        dice.style.backgroundImage='url(./assets/two.png)'
    }
    else if(diceNum=='3'){
        dice.style.backgroundImage='url(./assets/three.png)'
    }
    else if(diceNum=='4'){
        dice.style.backgroundImage='url(./assets/four.png)'
    }
    else if(diceNum=='5'){
        dice.style.backgroundImage='url(./assets/five.png)'
    }
    else{
        dice.style.backgroundImage='url(./assets/six.png)'
    }
    // ----------- dice button ----------------//

    setTimeout(function(){
        dicebtn.style.scale='0.9'
        setTimeout(()=> {
            dicebtn.style.scale='' 
        },100)
    },50)

    // -------------- double turns after 6 ------------ //

    if(diceNum!='6'){
        dicebtn.disabled=true;
        dicebtn.style.opacity='0.6'
        setTimeout(function() {

            // ------------- toggling turns ---------- //
            player1.classList.toggle('active'); 
            player2.classList.toggle('active');
            dice.style.backgroundImage='';
            dicebtn.disabled=false;
            dicebtn.style.opacity='1'
        },1000)
   
    }

    // -------------- opening the ludo coin -------- //

    if(diceNum=='1'|| diceNum=='6'){
        if(player1.classList.contains('active')){
            activepawn.style.opacity='1'
        }
        else{
            activepawn2.style.opacity='1'
        }
    }

    // -------------- pushing the dice value in arrays if six and 1 ----------//

    // -------------for player1 ------------//

    if((diceNum=='1'|| diceNum=='6') && player1.classList.contains('active')){
        if(diceNum=='1'){
            p1one.push('1')
        }
        if(diceNum=='6'){
            p1six.push('6')
        }
    }

    // -------------- for player2 --------------//

    if((diceNum=='1'|| diceNum=='6') && player2.classList.contains('active')){
        if(diceNum=='1'){
            p2one.push('1')
        }
        if(diceNum=='6'){
            p2six.push('6')
        }
    }

    // --------------------------------------- game play -------------------------- //

    // -------------------------- function call -----------------//
    // ------------ if player'1 turn---------//

    if((activepawn.style.opacity=='1') && player1.classList.contains('active')){

        // -------------- opeing the coin's with six and 1 only ----------//

        if(diceNum=='1'|| diceNum=='6'){
            if(diceNum=='6' && (p1one.length!=0 || p1six.length>1)){
                play('activepawn', 'p1sum', parseInt(diceNum))
            }
            else if(diceNum=='1' && p1six.length!=0){
                play('activepawn', 'p1sum', parseInt(diceNum))
            }
        }

        // ------------------after entering inside the game -----------//

        else{
            play('activepawn', 'p1sum', parseInt(diceNum))
        }
    }

    // --------------- if player'2 turn -----------//
    if((activepawn2.style.opacity=='1') && player2.classList.contains('active') ){

        // -------------- opeing the coin's with six and 1 only ----------//

        if(diceNum=='1'|| diceNum=='6'){

            if(diceNum=='6' && (p2one.length!=0 || p2six.length>1) ){
                play('activepawn2', 'p2sum',parseInt(diceNum))
            }
            else if(diceNum=='1' && p2six.length!=0){
                play('activepawn2', 'p2sum',parseInt(diceNum))
            }
        }

        // --------------- after entering inside the game ------------//

        else{
            play('activepawn2', 'p2sum',parseInt(diceNum))
        }
    }
    }
))




