let students = [
    { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
    { id: 2, name: "Trân Thị B", score: 4.2, gender: "Nữ" },
    { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
    { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
    { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" }
];
function lisyenStudent(list){
    return list.filter(item=>item.score>=8.0);
}
function lastStudent(list){
    let inseak=list.some(item=>item.score<=4.0);
    return inseak ? "Có sinh viên yếu ":"Không có sinh viên";
}
function creasStudent(list){
    return list.map(item=>{
        return `tên ${item.fullname} - Điểm ${item.score}`
    });
}
let exxcStudent=lisyenStudent(students);
let waraaaSTudent=lastStudent(students);
let disPlayStudnet=creasStudent(students);

console.log(exxcStudent);
console.log(waraaaSTudent);
console.log(disPlayStudnet);
