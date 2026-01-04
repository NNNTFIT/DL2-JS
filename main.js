function clock() {
    const n = new Date(); //lấy giờ hiện tại của máy tính người xài
    let gio = n.getHours(); //lấy ra số giờ
    let phut = n.getMinutes(); //lấy ra số phút
    let giay = n.getSeconds(); //lấy ra số giây

    //dùng toán tử 3 ngôi để xét điều kiện nếu mấy số đó chỉ là hàng đơn vị(bé hơn 10) thì thêm số 0 đằng trước cho đẹp
    gio = gio<10 ? `0${gio}`:gio;
    phut = phut<10 ? `0${phut}`:phut;
    giay = giay<10 ? `0${giay}`:giay;

    document.getElementById("box").innerHTML = `${gio}:${phut}:${giay}`;
}
clock();
setInterval(clock,1000); //này để cập nhật thời gian cứ 1s thì sẽ lấy giờ lại 1 lần
