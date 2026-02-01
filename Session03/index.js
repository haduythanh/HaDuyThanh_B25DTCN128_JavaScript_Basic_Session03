// loai vong lap ma biet truoc duoc so lan lap (for)
// for(khoi tao; dieu kien dung; buoc nhay){
//     logic nghiep vu
// }

//vd: in ra cac so tu 1 den 10
for (let i = 1; i <= 10; i++) {
    console.log("So thu tu:", i);
}
// B1: index = 1
// B2: kiem tra dieu kien
// B2.1: neu dieu kien dung => code se chay vao block va in ra index = 1
// B2.1.1: sau khi thuc hien xong logic trong block code -> tang gia tri len 1 (vao buoc nhay)
// B2.1.2 di kiem tra dieu kien -> quay ve buoc B2
// B2.2: dieu kien sai => ket thuc vong lap

// tinh tong ca so tu 1 den 20

let sum = 0;
for(let i = 1; i <= 20; i++){
    sum += i;
    console.log("Tong cac so tu 1 den 20:", sum);
}

// In ra ban cuu chuong
for(let i = 1; i <= 10; i++){
    console.log("bang cuu chuong:");
    for(let j = 1; j <= 10; j++){
        console.log(`${i} x ${j} = ${i * j}`);
    }
}

// vong lap khong biet truoc duoc so lan lap (while, do-while)
// In ra cac so tu 1 den 10
let i = 1;
while (i <= 10) {
    console.log("i = ", i);
    i++;
}

// xay dung ung dung doan so
// let number = "";
// while (number !== "123") {
//     number = prompt("Vui long nhap so");
// }
// console.log("so ban doan dung la:", number);

// xay dung ung dung kiem tra so nguyen duong
// let number = "";
// while(number <= 0){
//     number = Number(prompt("Nhap so nguyen bat ky"));
// }
// console.log("so vua nhap la:", number);


// Vong lap do - while
// let number = 1;
// do {
//     console.log("number: ",number);

//     number++;
// } while (number <= 10);

// gioi han dang nhap mat khau dang nhap vao app ngan hang

let count = 0;
let password = "";
do {
    password = prompt("vui long nhap mat khau");
    console.log("Dang nhap that bai");
    if (password !== "123"){
        count++;
    }
} while (count < 3 && password !== "123");

if(count === 3){
    console.log("Tai khoan bi khoa");
} else {
    console.log("dang nhap thanh cong");
}
