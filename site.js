const $=id=>document.getElementById(id), gh='https://github.com/balu2004naidu-hue007/';
const items=[
['kernel','Microkernel-X','Firmware','MICROKERNEL-X','A Cortex-M4 scheduler with IPC, mutexes and task recovery. QEMU recorded 2,002 context switches and 1,000 register checks without a reported failure.','Live lab'],
['dma','RISC-V DMA controller','RTL','riscv-dma-controller','A bare-metal driver and a SystemVerilog controller share memory with a PicoRV32 CPU. Explore why transfer size changes the faster choice.','Compare cycles'],
['spi','SPI-X','RTL','apb-spi-controller','An APB3 SPI master and slave with asynchronous FIFOs. Inspect the clock edge used to sample each bit in the four SPI modes.','View waveform'],
['can','AutoCore','Automotive','AutoCore-Automotive-ECU-Simulation','A C++17 simulation of four ECUs on a virtual CAN network. Inject transmission faults to understand why a controller stops transmitting.','Inject errors'],
['fault','AIBARS','Firmware','AIBARS','A C++ recovery engine for fault diagnosis, retry limits and incident replay. Compare a temporary sensor failure with a persistent one.','Test recovery'],
['sugar','Sugarcane maturity detector','Edge AI','Sugarcane-Maturity-Detector','An ESP32-S3 image classifier using quantized YOLO11n. It predicts maturity categories from images. Actual Brix measurement requires a separate reference test.',''],
['industrial','Equipment health monitor','Edge AI','AI-Industrial-Equipment-Health-Monitoring','A Python dashboard for synthetic machine data, anomaly detection and optional serial input. The repository documents model training and testing.','']
];
function cards(f){
 $('cards').innerHTML=items.filter(a=>f==='All'||a[2]===f).map(([id,name,tag,repo,info,lab])=>'<div class="card" id="'+id+'"><small>'+tag.toUpperCase()+'</small><h3>'+name+'</h3><p>'+info+'</p><div class="row">'+(lab?'<a href="'+(id==='kernel'?'https://balu2004naidu-hue007.github.io/MICROKERNEL-X/live.html':'#lab-'+id)+'">'+lab+' ↗</a>':'')+'<a href="'+gh+repo+'">Source ↗</a></div></div>').join('');
 if($('sugar'))$('sugar').insertAdjacentHTML('beforeend','<div class="photos"><a href="hardware-internals.jpg"><img loading="lazy" src="hardware-internals.jpg" alt="Wired boards and battery inside the prototype">Electronics</a><a href="oled-result.jpg"><img loading="lazy" src="oled-result.jpg" alt="OLED classification showing low Brix and not mature">OLED result</a></div>');
}
function buttons(name,values,select){
 for(const [key,label] of Object.entries(values)){let b=document.createElement('button');b.textContent=label;b.dataset.key=key;b.onclick=()=>select(key);$(name).append(b)}
}
function mark(id,key){for(let b of $(id).children)b.setAttribute('aria-pressed',b.dataset.key===key)}
function filter(f){mark('filters',f);cards(f)}
buttons('filters',Object.fromEntries(['All','Firmware','RTL','Automotive','Edge AI'].map(f=>[f,f])),filter);filter('All');
for(const [id,name] of Object.entries({Embedded_Firmware:'Embedded firmware',RTL_FPGA:'RTL and FPGA design',Automotive:'Automotive software',ECE:'General ECE'}))$('pdfs').innerHTML+='<a download href="resumes/Balaji_Naidu_V_'+id+'.pdf">'+name+' <span>↓ PDF</span></a>';
const tabs={dma:'DMA cycles',spi:'SPI waveform',can:'CAN dashboard',fault:'Fault recovery'};
buttons('tabs',tabs,key=>{if(location.hash==='#lab-'+key)lab(key);else location.hash='lab-'+key});
function lab(key){
 if(!Object.hasOwn(tabs,key))return;
 mark('tabs',key);$('source').href=gh+items.find(i=>i[0]===key)[3];let c=$('controls'),r=$('result');
 if(key==='dma'){
 c.innerHTML='<small>RECORDED PICORV32 SIMULATION</small><h3>Is DMA always faster?</h3><label>Copy size &nbsp;<select id="bytes"><option>16</option><option>64</option><option selected>256</option></select> bytes</label>';
 function update(){let [cpu,dma]=({16:[155,258],64:[551,342],256:[2135,720]})[$('bytes').value];
 r.innerHTML=[['CPU loop',cpu],['DMA including setup and polling',dma]].map(([t,v])=>t+' · '+v+' cycles<div class="bar" style="width:'+v/Math.max(cpu,dma)*100+'%"></div>').join('')+'<strong>'+(cpu<dma?'CPU':'DMA')+' saves '+Math.abs(cpu-dma)+' cycles.</strong><p>Controller setup costs more than it saves on the 16-byte transfer. These three points come from one simulator configuration.</p>'}
 $('bytes').onchange=update;update()
 }else if(key==='spi'){
 c.innerHTML='<small>ILLUSTRATIVE TIMING MODEL</small><h3>Which edge samples the bit?</h3><div class="row"><label>Mode <select id="mode"><option>0</option><option>1</option><option>2</option><option>3</option></select></label><label>Byte <input size="3" maxlength="2" id="byte" value="A5" aria-label="Hexadecimal byte"> hex</label></div>';
 function update(){
 let mode=+$('mode').value,pol=mode>>1,phase=mode&1,v=$('byte').value;
 if(!/^[0-9a-f]{1,2}$/i.test(v)){r.textContent='Enter one or two hexadecimal digits.';return}
 let bits=parseInt(v,16).toString(2).padStart(8,'0'),wave='M74 '+(pol?30:66),data='M74 145',lines='',prev=145;
 for(let i=0;i<8;i++){let x=110+72*i,s=x+36*phase,y=bits[i]==='1'?106:145;
 wave+=' H'+x+' V'+(pol?66:30)+' h36 V'+(pol?30:66);
 data+=' H'+(x-36+phase*36)+' V'+y+' h72';prev=y;
 lines+='<path d="M'+s+' 15V158" stroke="#ffb86c" stroke-dasharray="4 4"/><text x="'+(s-5)+'" y="181">'+bits[i]+'</text>'}
 r.innerHTML='<svg viewBox="0 0 730 195" role="img" aria-label="Clock and data timing for '+bits+'"><g font-family="monospace" font-size="18" fill="white"><text x="0" y="55">SCLK</text><text x="0" y="130">MOSI</text>'+lines+'</g><path d="'+wave+' H710 '+data+' H710" stroke="#99f7ca" stroke-width="3" fill="none"/></svg><p>CPOL '+pol+' · CPHA '+phase+' · Sample on the '+(pol===phase?'rising':'falling')+' edge at each orange line, most significant bit first. This ideal waveform is generated in the browser.</p>'}
 c.oninput=update;update()
 }else if(key==='can'){
 let errors=0;c.innerHTML='<small>SIMPLIFIED CAN ERROR MODEL</small><h3>When does the controller go offline?</h3><div class="row"><button id="one">Inject 1 error</button><button id="many">Inject 16 errors</button><button id="reset">Reset example</button></div>';
 function update(n){errors=n?Math.min(32,errors+n):0;let t=errors*8;
 r.innerHTML='<strong>'+['Error active','Error passive','Bus-Off'][Math.floor(t/128)]+'</strong><p>Controller A · '+errors+' injected errors · transmit error counter '+t+'</p><div class="bar" style="width:'+t/256*100+'%"></div><p>Transmission '+(t===256?'disabled':'enabled')+'. Each injection adds eight counts. This teaching model omits successful frames, protocol exceptions and bus recovery timing. Run AutoCore for the four-ECU simulation.</p>'}
 $('one').onclick=()=>update(1);$('many').onclick=()=>update(16);$('reset').onclick=()=>update(0);update(0)
 }else{
 c.innerHTML='<small>ILLUSTRATIVE RECOVERY POLICY</small><h3>When should retries stop?</h3><div class="row"><label>Sensor fault <select id="faultkind"><option>Temporary</option><option>Persistent</option></select></label><label>Retry limit <select id="cap"><option>1</option><option selected>2</option><option>3</option></select></label></div>';
 function update(){let limit=+$('cap').value,ok=$('faultkind').value==='Temporary'&&limit>=2;
 let trace=['Stale sample detected','Pause output'];for(let j=1;j<=(ok?2:limit);j++)trace.push('Restart '+j+' → '+(ok&&j===2?'fresh sample':'still stale'));
 r.innerHTML='<ol>'+trace.map(t=>'<li>'+t+'</li>').join('')+'</ol><strong>'+(ok?'Resume operation':'Enter safe mode')+'</strong><p>In this example the temporary fault clears after two restarts. The full C++ simulator uses configurable timing and health checks.</p>'}
 c.onchange=update;update()
 }
}
function route(){let h=location.hash.slice(1);if(h.startsWith('lab-')){ $('controls').oninput=$('controls').onchange=null;lab(h.slice(4));$('lab').scrollIntoView()}else if(items.some(x=>x[0]===h)){filter('All');$(h).scrollIntoView()}}
lab('dma');window.addEventListener('hashchange',route);route()
