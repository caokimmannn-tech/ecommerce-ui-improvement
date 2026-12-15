// Bài cải tiến theo mô hình DOM + jQuery của Freetuts.
if (!window.jQuery) document.getElementById('dependency').textContent='Không tải được jQuery. Kiểm tra Internet rồi tải lại trang.';
else $(function(){
 const container=$('#container'), bird=$('#bird'), pole=$('.pole');
 const pole_1=$('#pole_1'),pole_2=$('#pole_2');
 let timer=null, interval=40, level=1, score=0, state='ready', go_up=false;
 let x,y,v,topHeight,passed,best=0;
 try{best=Number(localStorage.getItem('flappyBest')||0)}catch(e){}
 const gap=200, width=()=>container.innerWidth(), height=()=>container.innerHeight();
 function hud(){ $('#level').text('Level '+level+' · '+interval+' ms');$('#score').text('Điểm: '+score+'/50');$('#best').text('Kỷ lục: '+best); }
 function draw(){bird.css('top',y);pole.css('left',x);pole_1.css('height',topHeight);pole_2.css('height',height()-topHeight-gap);hud()}
 function reset(){clearInterval(timer);timer=null;interval=40;level=1;score=0;go_up=false;x=width();y=height()/2-19;v=0;topHeight=100;passed=false;draw()}
 function collision(a,b){const r=a[0].getBoundingClientRect(),s=b[0].getBoundingClientRect();return r.left<s.right&&r.right>s.left&&r.top<s.bottom&&r.bottom>s.top}
 function stop_the_game(won){clearInterval(timer);timer=null;go_up=false;state=won?'win':'lost';$('#message').text(won?'CHIẾN THẮNG! 50 ĐIỂM':'Kết thúc! Điểm: '+score).show()}
 function playGame(){clearInterval(timer);timer=setInterval(tick,interval)}
 function updateLevel(){const next=score>=40?4:score>=20?3:score>=5?2:1;if(next!==level){level=next;interval=[40,30,25,20][level-1];playGame()}}
 function tick(){
  // Gia tốc nhỏ và khoảng trống rộng giúp điều khiển dễ hơn.
  v=go_up?Math.max(-4,v-.65):Math.min(4,v+.45);y+=v;x-=5;draw();
  if(y<0||y+bird.outerHeight()>height()||collision(bird,pole_1)||collision(bird,pole_2)){stop_the_game(false);return}
  if(!passed&&x+pole.outerWidth()<bird.position().left){passed=true;score++;best=Math.max(best,score);try{localStorage.setItem('flappyBest',best)}catch(e){};hud();if(score===50){stop_the_game(true);return}updateLevel()}
  if(x+pole.outerWidth()<0){x=width();topHeight=65+Math.floor(Math.random()*90);passed=false;draw()}
 }
 $('#play_btn').on('click',function(){reset();state='playing';$('#message').hide();playGame()});
 $(document).on('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();if(state==='playing')go_up=true}}).on('keyup',function(e){if(e.key==='ArrowDown')go_up=false});
 $(window).on('blur',function(){go_up=false;if(state==='playing')pause()});
 function pause(){if(state==='playing'){clearInterval(timer);timer=null;go_up=false;state='paused';$('#message').text('Tạm dừng').show()}else if(state==='paused'){state='playing';$('#message').hide();playGame()}}
 $('#pause').on('click',pause);reset();
});
