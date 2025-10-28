function getCurrentDate() {
    var currentDate = new Date(Date.now());
    return (currentDate);
}

function getYear(date) {
    return (new Date(date).getFullYear());
}

function getMonth(date) {
     return (new Date(date).getMonth() + 1);
}

function getDayOfMonth(date) {
     return (new Date(date).getDate());
}

function changeYear(date, year) {
    let newDate = new Date(date);
    newDate.setFullYear(year);
 return(newDate);
}

function addDays(date, days) {
    let newDate = new Date(date);
    newDate.setDate(newDate.getDate()+days);
 return(newDate);
}

function getDayOfWeek(date) {
    let newDate = new Date(date);
 return(newDate.getDay());
}

function formatDate(date) {
  let newDate = new Date(date);
 return(newDate.getDate()+"/"+(newDate.getMonth()+1)+"/"+ newDate.getFullYear());
}

function isBefore(date1, date2) {
let vDate1 = new Date (date1);
let vDate2 = new Date (date2);
if (vDate1<vDate2){
    return true;
}
else {
    return false;
}
}

function isAfter(date1, date2) {
    let vDate1 = new Date (date1);
let vDate2 = new Date (date2);
if (vDate1>vDate2){
    return true;
}
else {
    return false;
}
}

module.exports = {
    getCurrentDate,
    getYear,
    getMonth,
    getDayOfMonth,
    changeYear,
    addDays,
    getDayOfWeek,
    formatDate,
    isBefore,
    isAfter
};
