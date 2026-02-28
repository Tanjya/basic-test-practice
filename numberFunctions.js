// make these the functions getBigger, getSmallest, countValue


const getBigger = (a,b) =>{
    if (a>b){
        return a;
    } else{
        return b;}
}

const getSmallest = (arr) =>{
    if (arr.length === 0){
        return null;
    } else {
        for (let i of arr){
            if (typeof i != "number"){
                return null;
            }
        }
        return Math.min(...arr);
    }
}

const countValue = (arr, target) =>{
    //Returns null when passed an array only
    if (!(arr instanceof Array && typeof target == "number")){
        return null;
        //Returns null when passed an array only
    } else if (arr.length === 0 && target >= 0){ //"Returns zero when passed an empty array and a value"
           return 0;
        }

    let count = 0;
    for (let i of arr){
        if (i === target){
            count++;
        }
    }
    return count;
}

module.exports = { getBigger, getSmallest, countValue };