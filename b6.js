
let readerCardIds = [];
let readerNames = [];
let borrowedBookCodes = [];
let overdueDays = [];


let n = +prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?");
while (n <= 0) {
    n = +prompt("Vui lòng nhập số nguyên dương!");
}

for (let i = 0; i < n; i++) {

    let cardId = "";
    let isDuplicate;

    do {
        cardId = prompt(`Nhập mã thẻ bạn đọc thứ ${i + 1}:`);
        isDuplicate = false;

        if (cardId === "") {
            alert("Mã thẻ không được để trống!");
            continue;
        }

        for (let j = 0; j < readerCardIds.length; j++) {
            if (readerCardIds[j] === cardId) {
                isDuplicate = true;
                alert("Mã thẻ đã tồn tại, vui lòng nhập lại!");
                break;
            }
        }
    } while (cardId === "" || isDuplicate);

    readerCardIds.push(cardId);

    let name = "";
    while (name === "") {
        name = prompt(`Nhập tên bạn đọc thứ ${i + 1}:`);
        if (name === "") alert("Tên không được để trống!");
    }
    readerNames.push(name);

    let books = "";
    while (books === "") {
        books = prompt(
            `Nhập các mã sách đang mượn (cách nhau bởi dấu phẩy):`
        );
        if (books === "") alert("Không được để trống!");
    }
    borrowedBookCodes.push(books);

    let days = -1;
    while (days < 0) {
        days = +prompt("Nhập số ngày quá hạn (≥ 0):");
        if (days < 0) alert("Số ngày quá hạn phải ≥ 0!");
    }
    overdueDays.push(days);
}


let over10Count = 0;
for (let i = 0; i < overdueDays.length; i++) {
    if (overdueDays[i] >= 10) {
        over10Count++;
    }
}

let jsPytReaders = [];

for (let i = 0; i < borrowedBookCodes.length; i++) {
    let codes = borrowedBookCodes[i].toUpperCase();

    if (codes.includes("JS") && codes.includes("PYT")) {
        jsPytReaders.push(readerCardIds[i]);
    }
}

let maxIndex = 0;
for (let i = 1; i < overdueDays.length; i++) {
    if (overdueDays[i] > overdueDays[maxIndex]) {
        maxIndex = i;
    }
}

let over7Count = 0;
for (let i = 0; i < overdueDays.length; i++) {
    if (overdueDays[i] >= 7) {
        over7Count++;
    }
}

console.log("Tổng số bạn đọc quá hạn ≥ 10 ngày:", over10Count);

console.log("Danh sách mã thẻ bạn đọc mượn cả sách JS và PYT:");
if (jsPytReaders.length === 0) {
    console.log("Không có bạn đọc nào");
} else {
    for (let i = 0; i < jsPytReaders.length; i++) {
        console.log(jsPytReaders[i]);
    }
}

console.log(
    "Bạn đọc có số ngày quá hạn cao nhất:",
    readerNames[maxIndex],
    `(${overdueDays[maxIndex]} ngày)`
);

if (over7Count === 0) {
    console.log("Tình hình trả sách hôm nay khá tốt!");
} else if (over7Count >= 1 && over7Count <= 4) {
    console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
} else {
    console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
}
