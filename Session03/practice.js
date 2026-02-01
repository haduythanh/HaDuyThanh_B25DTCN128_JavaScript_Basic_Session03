let password = "";
let count = 0;
let isLogin = false;

do {
    password = prompt("nhap mat khau");
    if (count === 3){
        alert("Tai khoan bi khoa");
    }
    if (password !== "admin123"){
        count++;
    } else {
        alert("dang nhap thanh cong"); 
        isLogin = true;
    }
} while (password !== "admin123" && count < 3);

if (isLogin){
    let choice;
    let totalBook;
    let totalPrice = 0;

    do {
        choice = +prompt("Vui long nhap lua chon");
        switch (choice) {
            case 1:
                totalBook = prompt("Nhap so luong sach");
                for(let i = 0; i < totalBook; i++){
                    let price = prompt(`Nhap gia tien cua cuon sach ${i+1}`);

                    if (price <= 0 || isNaN(price)){
                        alert(`gia tien cua sach thu ${i + 1} khong hop le`);
                        continue;
                    }

                    totalPrice += price;
                }
                alert(`Tong tien cua lo sach ${totalPrice}`);
                break;
            case 2:
                for(let i = 1; i <= 3; i++){
                    for(let j = 1; j <= 5; j++){
                        if(i === 2 && j === 3) {
                            console.log("dang sua chua");
                            continue; 
                        }

                        console.log(`Khu vực ${i} - Kệ ${j}`);
                    }
                }
                break;
            case 3:
                alert("Ket thuc chuong trinh");
                break;
            default:
                alert("Nhap sai lua chon");
                break;
        }
    } while (choice !== 3);
}
