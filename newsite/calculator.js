"use strict";
const planes = {
  trixie: {rate:70,burn:6},
  gilligan: {rate:80,burn:6.5},
  wonka: {rate:85,burn:8.5},
  wilhelmina: {rate:85,burn:9.5}
};
const el=id=>document.getElementById(id);
const currency = new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"});
const money=n=>currency.format(n);
function update(){
  const plane=planes[el("aircraft").value],hours=Number(el("hours").value),fuel=Number(el("fuel").value),rentalRate=Number(el("rental").value);
  const dry=hours*plane.rate,gallons=hours*plane.burn,fuelCost=gallons*fuel,club=175+dry+fuelCost,rental=hours*rentalRate,diff=rental-club;
  const max=Math.max(club,rental,1);
  const set=(id,v)=>{el(id).textContent=v};
  set("hours-out",hours+" hr");set("fuel-out",money(fuel));set("ohc-total",money(club));set("rental-total",money(rental));
  el("ohc-bar").style.width=(club/max*100)+"%";el("rental-bar").style.width=(rental/max*100)+"%";
  set("difference-label",diff>0.005?"Estimated monthly savings":diff < -0.005?"Estimated additional club cost":"Estimated monthly difference");
  set("difference",money(Math.abs(diff)));el("difference").classList.toggle("negative",diff<-.005);
  set("dry-label",hours+" hr × $"+plane.rate+" dry");set("dry-cost",money(dry));set("fuel-label",gallons+" gal × "+money(fuel));set("fuel-cost",money(fuelCost));set("burn",plane.burn+" gal/hr");
}
for (const id of ["aircraft","rental","hours","fuel"]) el(id).addEventListener("input",update);
update();
