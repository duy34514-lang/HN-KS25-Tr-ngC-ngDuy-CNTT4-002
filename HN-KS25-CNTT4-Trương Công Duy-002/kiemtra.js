let film = [
    {id: "001", name: "avatar", time: "13:30", price: 20000}
] ;
const creatFilm = ( array) => {
    let checkId ;
    let checkName ;
    let newFilm = {} ;
    do {
        newFilm.id = prompt("nhập id phim");
        checkId = array.some((p) => newFilm.id == p.id) ;
        if (checkId) {
            alert("id đã tồn tại, vui lòng nhâp lại") ;
        }
    } while (checkId);
    do {
        newFilm.name = prompt("tên phim là") ;
        checkName = array.some((p) => newFilm.name == p.name) ;
        if (checkName) {
            alert("tên đã tồn tại, vui lòng nhâp lại") ;
        }
    } while (checkName);
    let flagTime = 0 ;
    do {
        flagTime = 0 ;
        newFilm.time = prompt("giờ chiếu phim là:[hh:mm]") ;
        let checkTime = newFilm.time.slice(":") ;
        if (checkTime[0] < 0 || checkTime[0] > 23 || checkTime[1] < 0 || checkTime[1] > 60 ) {
            alert("thời gian sai định dạng,nhập lại") ;
            flagTime = 1 ;
        }
    } while (flagTime);
    let checkPrice = 0 ;
    do {
        newFilm.price = +prompt("vui lòng nhập giá vé") ;
        if (newFilm.price < 0) {
            checkPrice = 1 ;
        }
    } while (checkPrice);
    array.push(newFilm) ;
    alert("thêm phim thành công") ;
}

const deleteFilm = (array) => {
    let seach = prompt("nhập tên phim bạn muốn xóa") ;
    let index = array.findIndex(p => p.name == seach) ;
    if (index = -1) {
        alert("tên phim không tồn tại") ;
        return ;
    }
    let choi = prompt(`ban muốn xóa ${array[index].name} (yes/no)`) ;
    switch (choi) {
        case "yes":
            array.splice(index, 1) ;
            alert("xóa phim thành công") ;
            break;
        case "no":
            break;
    }
}
const printFilm = (array) => {
    array.forEach(element => {
        console.log(`[${element.id}]:${element.name}  -  [${element.time}]. price:${element.price}`);
        
    });
}
const updateFilm = (array) => {
    let seach = prompt("nhap ten phim ban muốn cập nhật") ;
    let i = array.findIndex(p => p.name == seach) ;
    if (i = -1) {
        alert("tên phim không tồn tại") ;
        return ;
    }
    let flagTime = 0 ;
    do {
        flagTime = 0 ;
        array[i].time = prompt("giờ chiếu phim ", array[i].name ," là:[hh:mm]") ;
        if (array[i].time[0] < 0 || array[i].time[0] > 23 || array[i].time[1] < 0 || array[i].time[1] > 60 ) {
            alert("thời gian sai định dạng,nhập lại") ;
            flagTime = 1 ;
        }
    } while (flag);
    let checkPrice = 0 ;
    do {
        array[i].price = +prompt("vui lòng nhập giá vé mới") ;
        if (newFilm.price < 0) {
            checkPrice = 1 ;
        }
    } while (checkPrice);
    alert("cập nhật thành công") ;
}
const seachTimeFilm = (array) => {
    let seachTime = prompt("nhập thời gian phim bạn muốn tìm [hh:mm]") ;
    let flagTime = 0 ;
    do {
        flagTime = 0 ;
        let checkTime = seachTime.slice(":") ;
        if (checkTime[0] < 0 || checkTime[0] > 23 || checkTime[1] < 0 || checkTime[1] > 60 ) {
            alert("thời gian sai định dạng,nhập lại") ;
            flagTime = 1 ;
        }
    } while (flagTime);
    let listTimeFilm = array.filter(p => p.time == seachTime) ;
    if (listTimeFilm = []) {
        alert("không có phim nào trong khoảng thời gian", seachTime) ;
    }
    listTimeFilm.forEach((element) => {
        console.log(`[${element.id}]:${element.name}  -  [${element.time}]. price:${element.price}`);
    }) ;
}
const totalPriceFilm = (array) => {
    let sum = array.reduce((a, e) => {
        return a += e.price ;
    }) ;
    console.log("tổng giá tiền vé là", sum);
    
}
const sortPriceFilm = (array) => {
    let choi = prompt(`
        1. sắp xếp tăng dân
        2. sắp xếp giảm dần`) ;
    if (choi == 1) {
        let up = array.sort((a, b) => a - b) ;
        printFilm(up) ;
    } else if (choi == 2) {
        let low = array.sort((a, b) => a - b) ;
        printFilm(low) ;
    }
}
const seachPriceRange = (array) => {
    let flag = 1 ;
    let low = prompt("nhập khoảng giá thấp") ;
    let hight = prompt("khoảng giá cao") ;
    while (low < hight) {
        alert("khoảng giá không hợp lệ, nhập lại");
        low = prompt("nhập khoảng giá thấp") ;
        hight = prompt("khoảng giá cao") ;
    }
    for (let i = 0; array[i].price < hight; i++) {
        if (array[i].price >= low) {
            console.log(`[${element.id}]:${element.name}  -  [${element.time}]. price:${element.price}`);
            flag =0 ;
        }
    }
    if (flag) {
        alert("không có phim nào trong khoảng này") ;
    }
}
let key ;
do {
    key = +prompt(`chon chức năng:
        1. tạo phim
        2. xóa phim
        3. hiển thị danh sách phim
        4. cập nhật phim
        5. tìm kiếm trong khoảng thời gian
        6. tổng giá các vé phim
        7. sắp xếp theo giá vé
        8. tìm kiếm khoảng tiền
        0. thoát `) ;
    switch (key) {
        case 1:
            creatFilm(film) ;
            break;
        case 2:
            deleteFilm(film) ;
            break;
        case 3:
            printFilm(film) ;
            break;
        case 4:
            updateFilm(film) ;
            break;
        case 5:
            seachTimeFilm(film) ;
            break;
        case 6:
            totalPriceFilm(film) ;
            break;
        case 7:
            sortPriceFilm(film) ;
            break;
        case 8:
            seachPriceRange(film) ;
            break;
        default:
            alert("vui lòng chỉ chọn 1-2-3-4-5-6-7-8-0") ;
            break;
    }
} while (key != 0);