h5gg.clearResults();
h5gg.searchNumber("32400","I32","0x100000000","0x170000000")
base1 = h5gg.getResultsCount()
base2 = h5gg.getResults(base1);
base3 = base2[0].address;
alert(base3) 
function off(add){
add = "0x" + add.toString(16)
alert(add)
    rs = add.toString(16) - base3.toString(16)
    return rs.toString(16)
} 

/*アイテム*/
h5gg.clearResults();
h5gg.searchNumber("99","I32","0x100000000","0x170000000")
h5gg.searchNearby("98","I32","0x30")
h5gg.searchNumber("99","I32","0x100000000","0x170000000")
list = h5gg.getResultsCount();
base = h5gg.getResults(list);
a = 0
for (i=0;i<=200;i++){
    if (h5gg.getValue(base[i].address - 4,"I32") == 0 && h5gg.getValue(base[i].address - 4*12 ,"I32") == 98 && h5gg.getValue(base[i].address - 4*24 ,"I32") == 97){
        bases = base[i].address
        alert("check-"+ i)
        a = 1
        break
    }
    a = 0
}
if (a == 0){
    alert("該当なし")
}
base2 = BigInt(bases) + BigInt(4*21)
is = h5gg.getValue("0x"+base2.toString(16),"I32")
h5gg.clearResults();
h5gg.searchNumber(is,"I32","0x100000000","0x170000000")
list = h5gg.getResultsCount()
base = h5gg.getResults(list)
base1 = base[0].address
base2 = BigInt(base1)  + BigInt(4*6)
offs = off(base2)
alert("0x"+offs)
