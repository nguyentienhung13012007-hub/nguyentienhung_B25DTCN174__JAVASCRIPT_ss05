
let booksId = [];
let booksName = [];
let bookStatus = [];


let n = +prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?");
while (n <= 0) {
    n = +prompt("Vui lòng nhập số nguyên dương!");
}


for (let i = 0; i < n; i++) {

    let id = "";
    while (id === "") {
        id = prompt(`Nhập mã sách thứ ${i + 1}:`);
    }
    booksId.push(id);

    let name = "";
    while (name === "") {
        name = prompt(`Nhập tên sách thứ ${i + 1}:`);
    }
    booksName.push(name);

    let statusChoice = "";
    let status = "";

    while (status === "") {
        statusChoice = prompt(
            "Nhập tình trạng ban đầu:\n" +
            "1. Hỏng nhẹ\n" +
            "2. Hỏng nặng\n" +
            "3. Cần sửa gấp"
        );

        if (statusChoice === "1") status = "Hỏng nhẹ";
        else if (statusChoice === "2") status = "Hỏng nặng";
        else if (statusChoice === "3") status = "Cần sửa gấp";
        else alert("Lựa chọn không hợp lệ!");
    }
    bookStatus.push(status);
}


console.log("===== DANH SÁCH BAN ĐẦU =====");
for (let i = 0; i < booksId.length; i++) {
    console.log(`${i + 1}. ${booksId[i]} | ${booksName[i]} | ${bookStatus[i]}`);
}


let choice;
do {
    choice = prompt(
        "Bạn muốn làm gì?\n" +
        "1. Sửa tình trạng sách\n" +
        "2. Loại bỏ (xóa) sách\n" +
        "0. Kết thúc và in báo cáo"
    );

 
    if (choice === "1") {
        let editId = prompt("Nhập mã sách cần sửa:");
        let index = -1;

        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === editId) {
                index = i;
                break;
            }
        }

        if (index === -1) {
            alert("Không tìm thấy mã sách!");
        } else {
            let newChoice = "";
            let newStatus = "";

            while (newStatus === "") {
                newChoice = prompt(
                    "Chọn tình trạng mới:\n" +
                    "1. Hỏng nhẹ\n" +
                    "2. Hỏng nặng\n" +
                    "3. Cần sửa gấp\n" +
                    "4. Đã sửa xong\n" +
                    "5. Loại bỏ"
                );

                if (newChoice === "1") newStatus = "Hỏng nhẹ";
                else if (newChoice === "2") newStatus = "Hỏng nặng";
                else if (newChoice === "3") newStatus = "Cần sửa gấp";
                else if (newChoice === "4") newStatus = "Đã sửa xong";
                else if (newChoice === "5") newStatus = "Loại bỏ";
                else alert("Lựa chọn không hợp lệ!");
            }

            bookStatus[index] = newStatus;
            alert("Cập nhật thành công!");
        }

        console.log("===== DANH SÁCH HIỆN TẠI =====");
        for (let i = 0; i < booksId.length; i++) {
            console.log(`${i + 1}. ${booksId[i]} | ${booksName[i]} | ${bookStatus[i]}`);
        }
    }

    
    else if (choice === "2") {
        let deleteId = prompt("Nhập mã sách cần xóa:");
        let index = -1;

        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === deleteId) {
                index = i;
                break;
            }
        }

        if (index === -1) {
            alert("Không tìm thấy mã sách!");
        } else {
            booksId.splice(index, 1);
            booksName.splice(index, 1);
            bookStatus.splice(index, 1);
            alert("Đã loại bỏ sách!");
        }

        console.log("===== DANH SÁCH HIỆN TẠI =====");
        for (let i = 0; i < booksId.length; i++) {
            console.log(`${i + 1}. ${booksId[i]} | ${booksName[i]} | ${bookStatus[i]}`);
        }
    }

} while (choice !== "0");

let repaired = 0;
let removed = 0;

for (let i = 0; i < bookStatus.length; i++) {
    if (bookStatus[i] === "Đã sửa xong") repaired++;
    if (bookStatus[i] === "Loại bỏ") removed++;
}

console.log("===== BÁO CÁO CUỐI =====");
console.log("Tổng số sách còn lại:", booksId.length);
console.log("Số sách đã sửa xong:", repaired);
console.log("Số sách loại bỏ:", removed);

console.log("Danh sách sách còn lại:");
for (let i = 0; i < booksId.length; i++) {
    console.log(`${i + 1}. ${booksId[i]} | ${booksName[i]} | ${bookStatus[i]}`);
}
