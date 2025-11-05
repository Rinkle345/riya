/* ===== Realistic Fireworks ===== */
const canvas=document.getElementById("fireworks"),ctx=canvas.getContext("2d");
canvas.width=innerWidth;canvas.height=innerHeight;
window.addEventListener("resize",()=>{canvas.width=innerWidth;canvas.height=innerHeight;});

let fireworks=[],particles=[];

  class Firework{
    constructor(sx,sy,tx,ty){
      this.x=sx;this.y=sy;this.tx=tx;this.ty=ty;
      this.coordinates=[[sx,sy],[sx,sy],[sx,sy]];
      this.angle=Math.atan2(ty-sy,tx-sx);
      this.speed=2;this.accel=1.05;
      this.brightness=random(50,70);
    }
    update(index){
      this.coordinates.pop();this.coordinates.unshift([this.x,this.y]);
      this.speed*=this.accel;
      this.x+=Math.cos(this.angle)*this.speed;
      this.y+=Math.sin(this.angle)*this.speed;
      if(dist(this.x,this.y,this.tx,this.ty)<5){
        createParticles(this.tx,this.ty);
        fireworks.splice(index,1);
      }
    }
    draw(){
      ctx.beginPath();
      ctx.moveTo(this.coordinates[this.coordinates.length-1][0],this.coordinates[this.coordinates.length-1][1]);
      ctx.lineTo(this.x,this.y);
      ctx.strokeStyle=`hsl(${random(40,60)},100%,${this.brightness}%)`;
      ctx.stroke();
    }
  }

  class Particle{
    constructor(x,y){
      this.x=x;this.y=y;
      this.coordinates=[[x,y],[x,y],[x,y]];
      this.angle=random(0,Math.PI*2);
      this.speed=random(2,12);
      this.friction=0.94;
      this.gravity=1;
      this.hue=random([45,50,55]); // golden-yellow-white
      this.brightness=random(65,85);
      this.alpha=1;
      this.decay=random(0.010,0.020);
    }
    update(index){
      this.coordinates.pop();
      this.coordinates.unshift([this.x,this.y]);
      this.speed*=this.friction;
      this.x+=Math.cos(this.angle)*this.speed;
      this.y+=Math.sin(this.angle)*this.speed+this.gravity;
      this.alpha-=this.decay;
      if(this.alpha<=0.05){particles.splice(index,1);}
    }
    draw(){
      ctx.beginPath();
      ctx.moveTo(this.coordinates[this.coordinates.length-1][0],this.coordinates[this.coordinates.length-1][1]);
      ctx.lineTo(this.x,this.y);
      ctx.strokeStyle=`hsla(${this.hue},100%,${this.brightness}%,${this.alpha})`;
      ctx.stroke();
    }
  }

  function createParticles(x,y){
    let count=180; // 🔥 more particles for dense blast
    while(count--){particles.push(new Particle(x,y));}
  }

  function loop(){
    requestAnimationFrame(loop);
    ctx.globalCompositeOperation="destination-out";
    ctx.fillStyle="rgba(0,0,0,0.5)";
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.globalCompositeOperation="lighter";

    let i=fireworks.length;while(i--){fireworks[i].draw();fireworks[i].update(i);}
    let j=particles.length;while(j--){particles[j].draw();particles[j].update(j);}

    // 🔥 More frequent fireworks, random starting point (anywhere in screen bottom)
    if(Math.random()<0.15){
      let sx=random(0,canvas.width);  // anywhere from bottom
      let sy=canvas.height;
      let tx=random(0,canvas.width); // random blast location
      let ty=random(0,canvas.height/2);
      fireworks.push(new Firework(sx,sy,tx,ty));
    }
  }

  function random(min,max){
    if(Array.isArray(min)) return min[Math.floor(Math.random()*min.length)];
    return Math.random()*(max-min)+min;
  }
  function dist(aX,aY,bX,bY){return Math.sqrt((bX-aX)**2+(bY-aY)**2);}
  loop();
loop();
