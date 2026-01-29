let month= +prompt("Nhập tháng trong năm:");
switch (month) {
    case 2:{
        console.log(`Tháng ${month} có 28||29 ngày`);
    }
        break;
    case 3:{
        console.log(`Tháng ${month} có 31 ngày`);
        break
    }
    case 4: {
        console.log(`Tháng ${month} có 30 ngày`);
        break
    }
    default:
        console.log(`CUỐI`);
        break;
}