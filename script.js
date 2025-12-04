(() => {
  // Simple coin-fall animation (monedas doradas)
  const canvas = document.getElementById('confetti');
  const ctx = canvas.getContext && canvas.getContext('2d');
  let W = canvas.width = innerWidth;
  let H = canvas.height = innerHeight;

  window.addEventListener('resize', () => { W = canvas.width = innerWidth; H = canvas.height = innerHeight; });

  function random(min, max){ return Math.random() * (max - min) + min }

  function makeParticle(){
    // types: 'heart' or 'rose'
    const pinks = ['#ff7aa2','#ff5c8a','#ff8fb1','#ff3b6f','#ffb3c6'];
    const reds = ['#e53935','#d32f2f','#c62828'];
    const type = Math.random() < 0.55 ? 'heart' : 'rose';
    const color = type === 'heart' ? (pinks[Math.floor(random(0, pinks.length))]) : (reds[Math.floor(random(0, reds.length))]);
    return {
      x: random(0, W),
      y: random(-30, -60),
      vx: random(-1.4, 1.4),
      vy: random(1.6, 3.8),
      size: random(12, 26),
      color: color,
      type: type,
      rot: random(0, Math.PI*2),
      velRot: random(-0.12, 0.12),
      wobble: random(0.01, 0.045)
    }
  }

  let particles = [];
  let animating = false;
  function burst(n=80){
    for(let i=0;i<n;i++) particles.push(makeParticle());
  }

  // draw a heart centered at 0,0 with given size
  function drawHeart(ctx, s, color){
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    const scale = s / 40;
    ctx.moveTo(0, -10 * scale);
    ctx.bezierCurveTo(12 * scale, -28 * scale, 36 * scale, -22 * scale, 36 * scale, -2 * scale);
    ctx.bezierCurveTo(36 * scale, 16 * scale, 20 * scale, 30 * scale, 0, 40 * scale);
    ctx.bezierCurveTo(-20 * scale, 30 * scale, -36 * scale, 16 * scale, -36 * scale, -2 * scale);
    ctx.bezierCurveTo(-36 * scale, -22 * scale, -12 * scale, -28 * scale, 0, -10 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // draw a simple rose / flower
  function drawRose(ctx, s, color){
    ctx.save();
    const petals = 6;
    for(let i=0;i<petals;i++){
      ctx.beginPath();
      ctx.fillStyle = color;
      ctx.ellipse(Math.cos(i/petals*Math.PI*2)*s*0.15, Math.sin(i/petals*Math.PI*2)*s*0.12, s*0.45, s*0.28, i/petals*Math.PI*2, 0, Math.PI*2);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.fillStyle = '#fff4f6';
    ctx.arc(0,0,s*0.18,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
  }

  function update(){
    animating = true;
    ctx.clearRect(0,0,W,H);
    for(let i=particles.length-1;i>=0;i--){
      const p = particles[i];
      p.x += p.vx; p.y += p.vy; p.vy += 0.03; p.rot += p.velRot;
      // draw heart or rose particle
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      if(p.type === 'heart'){
        drawHeart(ctx, p.size, p.color);
      } else {
        drawRose(ctx, p.size, p.color);
      }
      ctx.restore();
      // gentle horizontal wobble
      p.x += Math.sin(p.y * p.wobble) * 0.9;
      if(p.y > H + 80) particles.splice(i,1);
    }
    if(particles.length) requestAnimationFrame(update);
    else animating = false;
  }

  // Note: el audio fue removido por preferencia; sólo queda la animación confetti

  // DOM actions
  const playBtn = document.getElementById('playBtn');
  const printBtn = document.getElementById('printBtn');
  playBtn.addEventListener('click', () => {
    // bigger, coin-like burst
    burst(120);
    if(!animating) requestAnimationFrame(update);
    // small pulse animation on card
    const card = document.getElementById('card');
    card.animate([{transform:'scale(1)'},{transform:'scale(1.03)'},{transform:'scale(1)'}],{duration:520,easing:'ease-out'});
  });

  printBtn.addEventListener('click', () => window.print());

  // Auto-run a subtle intro confetti once after load
  window.addEventListener('load', ()=>{
    // burst automático más visible al cargar
    setTimeout(()=>{ burst(60); if(!animating) requestAnimationFrame(update); }, 400);
  });

  // Signature replay control
  const sigEl = document.getElementById('signature');
  const sigPath = document.getElementById('sigPath');
  function playSignature(){
    if(!sigEl || !sigPath) return;
    // reset by removing class and forcing reflow
    sigEl.classList.remove('animate');
    // force reflow
    void sigEl.offsetWidth;
    sigEl.classList.add('animate');
  }
  // play once after small delay so user sees it
  window.addEventListener('load', ()=>{ setTimeout(playSignature, 900); });
  // replay on click/tap
  if(sigEl) sigEl.addEventListener('click', playSignature);

})();
