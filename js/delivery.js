const total = Number(prompt('შეკვეთის თანხა (ლარი):'));
const city = 'ბათუმი';
const express = confirm('ექსპრეს მიტანა? (+3 ლარი)');
let delivery = 0;

if (total >= 50) {
    delivery = 0;
} else if (total >= 20) {
    delivery = 5;
} else {
    delivery = 8;
}

if (express) {
    delivery = delivery + 3;
}

if (city === 'თბილისი' || city === 'რუსთავი') {
    console.log('მიტანა: იმავე დღეს');
} else {
    console.log('მიტანა: 2–3 დღეში');
}

switch (delivery) {
    case 0:
        console.log('მიტანა უფასოა!');
        break;
    default:
        console.log(`მიტანის ფასი: ${delivery} ლარი`);
}