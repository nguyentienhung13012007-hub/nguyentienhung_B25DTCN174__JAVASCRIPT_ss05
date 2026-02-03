
let booksId = [];
let booksName = [];
let booksCategory = [];
let inventoryQuantity = [];


let n = +prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay?");
while (n <= 0) {
    n = +prompt("Vui lòng nhập số nguyên dương!");
}


for (let i = 0; i < n; i++) {

    
    let id = "";
    let isDuplicate;

    do {
        id = prompt(`Nhập mã sách thứ ${i + 1}:`);
        isDuplicate = false;

        if (id === "") {
            alert("Mã sách không được để trống!");
            continue;
        }

        for (let j = 0; j < booksId.length; j++) {
            if (booksId[j] === id) {
                isDuplicate = true;
                alert("Mã sách đã tồn tại, vui lòng nhập lại!");
                break;
            }
        }
    } while (id === "" || isDuplicate);

    booksId.push(id);


    let name = "";
    while (name === "") {
        name = prompt(`Nhập tên sách thứ ${i + 1}:`);
        if (name === "") alert("Tên sách không được để trống!");
    }
    booksName.push(name);

    
    let category = "";
    while (category === "") {
        category = prompt(
            `Nhập các thể loại của sách thứ ${i + 1} (cách nhau bởi dấu phẩy):`
        );
        if (category === "") alert("Thể loại không được để trống!");
    }
    booksCategory.push(category);

    
    let quantity = -1;
    while (quantity < 0) {
        quantity = +prompt(`Nhập số lượng tồn kho của sách thứ ${i + 1}:`);
        if (quantity < 0) alert("Tồn kho phải ≥ 0!");
    }
    inventoryQuantity.push(quantity);
}


let programmingCount = 0;

for (let i = 0; i < booksCategory.length; i++) {
    let categoryLower = booksCategory[i].toLowerCase();
    if (categoryLower.includes("lập trình")) {
        programmingCount++;
    }
}

let jsWebIds = [];

for (let i = 0; i < booksCategory.length; i++) {
    let categoryLower = booksCategory[i].toLowerCase();
    if (categoryLower.includes("javascript") && categoryLower.includes("web")) {
        jsWebIds.push(booksId[i]);
    }
}

let minIndex = 0;
for (let i = 1; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] < inventoryQuantity[minIndex]) {
        minIndex = i;
    }
}

console.log(`Tổng số sách thuộc thể loại 'Lập trình': ${programmingCount}`);

console.log("Danh sách mã sách thuộc cả hai thể loại 'JavaScript' và 'Web':");
if (jsWebIds.length === 0) {
    console.log("Không có sách nào");
} else {
    for (let i = 0; i < jsWebIds.length; i++) {
        console.log(jsWebIds[i]);
    }
}

console.log("Loại sách có số lượng tồn kho thấp nhất:");
console.log(
    `Mã sách: ${booksId[minIndex]}, ` +
    `Tên sách: ${booksName[minIndex]}, ` +
    `Tồn kho: ${inventoryQuantity[minIndex]}`
);
