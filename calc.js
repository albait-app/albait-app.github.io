// 알바잇 앱(pay_engine.dart·rates.dart 2027)과 같은 계산식
const R={min:10700,pension:.05,health:.03595,ltc:.139,empBp:100,empMinPay:800000,minHours:60,pMin:410000,pMax:6590000,weeks:365/7/12};
const fl=v=>Math.floor(v+1e-9), f10=v=>Math.floor(v/10+1e-9)*10;
function calc({wage,dayMin,days,nightMin=0,small=false,holiday=true,tax='none',over3=false}){
  const total=dayMin*days, pm=wage/60;
  const base=fl(dayMin*pm)*days;
  let ot=0,night=0;
  if(!small){
    const d=Math.max(0,dayMin-480)*days, w=Math.max(0,total-2400);
    ot=fl(Math.max(d,w)*pm*.5);
    night=fl(Math.min(nightMin,dayMin)*pm*.5)*days;
  }
  const sched=Math.min(dayMin,480)*days/60;
  const holH=holiday&&sched>=15?Math.min(8,sched/40*8):0;
  const hol=fl(holH*wage);
  const week=base+ot+night+hol;
  const month=fl(week*R.weeks);
  const ded=deduct(month,tax,sched*R.weeks,over3);
  return {sched,holH,base,ot,night,hol,week,month,ded,net:month-ded.sum};
}
function deduct(g,tax,hours,over3){
  if(tax==='biz'){const a=f10(g*.02),b=fl(a*.1);return{list:[['소득세 2%',a],['지방소득세 0.2%',b]],sum:a+b}}
  if(tax==='four'){
    const c=hours>=R.minHours, b=Math.min(R.pMax,Math.max(R.pMin,Math.floor(g/1000)*1000));
    const p=c?f10(b*R.pension):0,h=c?f10(g*R.health):0,l=c?f10(h*R.ltc):0,e=(over3||g>=R.empMinPay)?Math.floor(g*R.empBp/10000):0;
    return{list:[['국민연금',p],['건강보험',h],['장기요양보험',l],['고용보험',e]],sum:p+h+l+e}
  }
  return{list:[],sum:0};
}
if(typeof module!=='undefined')module.exports={calc,deduct,R};
