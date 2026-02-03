let arr = [];
let n = +prompt("Bạn muốn trả bao nhiêu cuốn sách?");

for (let i = 0; i < n; i++) {
    let bookName = prompt(`Nhập tên sách thứ ${i + 1}`);
    arr.push(bookName);
}

console.log("Tổng số sách đã trả:", arr.length);
console.log("Danh sách sách đã trả:");

for (let i = 0; i < arr.length; i++) {
    console.log(`${i + 1}. ${arr[i]}`);
}
