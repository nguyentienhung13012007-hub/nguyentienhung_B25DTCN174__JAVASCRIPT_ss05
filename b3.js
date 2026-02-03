let booksId = [];
let booksName = [];
let inventoryQuantity = [];

let lowStockCount = 0;        
let zeroStockIds = [];        

let n = +prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay?");

for (let i = 0; i < n; i++) {
    let id = prompt(`Nhập mã sách thứ ${i + 1}`);
    booksId.push(id);

    let nameBook = prompt(`Nhập tên sách thứ ${i + 1}`);
    booksName.push(nameBook);

    let quantity = +prompt("Nhập số lượng tồn kho hiện tại");
    inventoryQuantity.push(quantity);

    if (quantity <= 5) {
        lowStockCount++;
    }

    if (quantity === 0) {
        zeroStockIds.push(id);
    }
}

console.log("Tổng số loại sách:", n);
console.log("Số loại sách có tồn kho ≤ 5 bản:", lowStockCount);

console.log("Tất cả mã sách có tồn kho bằng 0:");
if (zeroStockIds.length === 0) {
    console.log("Không có sách nào tồn kho bằng 0");
} else {
    for (let i = 0; i < zeroStockIds.length; i++) {
        console.log(`${i + 1}. ${zeroStockIds[i]}`);
    }
}
