let arr=[];
let count=0;
let n=+prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn");
for(let i=0;i<n;i++){
    let bookName=prompt("Nhập tên sách bị trả muộn");
    arr.push(bookName);
    arr[i].length;
    if(arr[i].length>20){
        count++;
    }
}
console.log("tổng số sách trả muộn là:",arr.length);

console.log("số  lượng sách có tên dài hơn 20 kí tự :",count);

for(let i=0;i<arr.length;i++){
    console.log(`${i+1}.${arr[i]}`);
}
