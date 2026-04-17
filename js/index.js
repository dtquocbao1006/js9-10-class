function getDomId(id) {
  return document.getElementById(id);
}

var dsNhanVien = [];

function hienThiTable(data) {
  var tbody = document.getElementById("tableDanhSach");
  var html = "";

  for (var i = 0; i < data.length; i++) {
    var nv = data[i];

    html += "<tr>";
    html += "<td>" + nv.tknv + "</td>";
    html += "<td>" + nv.ten + "</td>";
    html += "<td>" + nv.email + "</td>";
    html += "<td>" + nv.datepicker + "</td>";
    html += "<td>" + nv.chucvu + "</td>";
    html += "<td>" + nv.tongLuong() + "</td>";
    html += "<td>" + nv.xepLoai() + "</td>";
    html += `<td>
        <button class="btn btn-info btn-sm" onclick="suaNV('${nv.tknv}')">Sửa</button>
        <button class="btn btn-danger btn-sm" onclick="xoaNV('${nv.tknv}')">Xóa</button>
    </td>`;    
    html += "</tr>";
  }

  tbody.innerHTML = html;
}

function NhanVien(tknv, ten, email, password, datepicker, luongCB, chucvu, gioLam) {
  this.tknv = tknv;
  this.ten = ten;
  this.email = email;
  this.password = password;
  this.datepicker = datepicker;
  this.luongCB = Number(luongCB);
  this.chucvu = chucvu;
  this.gioLam = Number(gioLam);

  // tính tổng lương
  this.tongLuong = function () {
    if (this.chucvu === "Sếp") {
      return this.luongCB * 3;
    } else if (this.chucvu === "Trưởng phòng") {
      return this.luongCB * 2;
    } else {
      return this.luongCB;
    }
  };

  // xếp loại
  this.xepLoai = function () {
    if (this.gioLam >= 192) {
      return "Xuất sắc";
    } else if (this.gioLam >= 176) {
      return "Giỏi";
    } else if (this.gioLam >= 160) {
      return "Khá";
    } else {
      return "Trung bình";
    }
  };
}

function themNV() {
  let tknv = getDomId('tknv').value;
  let tenNV = getDomId('name').value;
  let email = getDomId('email').value;
  let password = getDomId('password').value;
  let datepicker = getDomId('datepicker').value;
  let luongCB = getDomId('luongCB').value;
  let chucvu = getDomId('chucvu').value;
  let gioLam = getDomId('gioLam').value;

  if (tknv === "" || tenNV === "" || email === "" || password === "" || luongCB === "" || datepicker === "" || chucvu === "" || gioLam === "" ) {
    alert("Vui lòng nhập đầy đủ thông tin và không được bỏ trống");
    return;
  }

  if (luongCB < 1000000 || luongCB > 20000000) {
    alert("Lương không hợp lệ(1000000 < Lương < 20000000)");
    return;
  }

  if (gioLam < 80 || gioLam > 200) {
    alert("Giờ làm không hợp lệ(80 < giờ làm < 200)");
    return;
  }

  if (!/^[0-9]{4,6}$/.test(tknv)) {
    alert("Tài khoản phải 4-6 chữ số");
    return;
  }

  if (!/^[a-zA-ZÀ-ỹ\s]+$/.test(tenNV)) {
    alert("Tên phải là chữ");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert("Email sai định dạng");
    return;
  }

  if (!/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{6,10}$/.test(password)) {
    alert("Password 6-10 ký tự, có số, hoa, ký tự đặc biệt");
    return;
  }

  if (chucvu === "Chọn chức vụ") {
    alert("Chọn chức vụ hợp lệ");
    return;
  }

  let nv = new NhanVien(tknv, tenNV, email, password, datepicker, luongCB, chucvu, gioLam);
  dsNhanVien.push(nv);
  hienThiTable(dsNhanVien);

  resetForm();
  dongModal();
}

function resetForm() {
  getDomId('tknv').value = "";
  getDomId('name').value = "";
  getDomId('email').value = "";
  getDomId('password').value = "";
  getDomId('datepicker').value = "";
  getDomId('luongCB').value = "";
  getDomId('chucvu').value = "Chọn chức vụ";
  getDomId('gioLam').value = "";
}

// đóng modal
function dongModal() {
    $("#myModal").modal("hide")
}

function moModal() {
    resetForm();
    $("#exampleModal").modal("show")
}

//xóa nhân viên
function xoaNV(tknv) {
  swal({
    title: "Bạn có chắc muốn xóa nhân viên này?",
    text: "Một khi đã xóa, bạn sẽ không thể khôi phục lại!",
    icon: "warning",
    buttons: ["Hủy", "Xóa"],
    dangerMode: true
  }).then(function (willDelete) {
    if (willDelete) {
      for (var i = 0; i < dsNhanVien.length; i++) {
        if (dsNhanVien[i].tknv == tknv) {
          dsNhanVien.splice(i, 1);
          break;
        }
      }

      hienThiTable(dsNhanVien);

      swal("Đã xóa!", "Nhân viên đã bị xóa.", "success");
    }
  });
}

//cập nhật nhân viên
function suaNV(tknv) {
  var nv;

  for (var i = 0; i < dsNhanVien.length; i++) {
    if (dsNhanVien[i].tknv == tknv) {
      nv = dsNhanVien[i];
      break;
    }
  }

  getDomId('tknv').value = nv.tknv;
  getDomId('name').value = nv.ten;
  getDomId('email').value = nv.email;
  getDomId('password').value = nv.password;
  getDomId('datepicker').value = nv.datepicker;
  getDomId('luongCB').value = nv.luongCB;
  getDomId('chucvu').value = nv.chucvu;
  getDomId('gioLam').value = nv.gioLam;

  getDomId('tknv').disabled = true;
  getDomId("btnThemNV").disabled = true;

  $("#myModal").modal("show");
}

function capNhatNV() {
    //lấy ra tknv và các thông tin để check
  let tknv = getDomId('tknv').value;

  let tenNV = getDomId('name').value;
  let email = getDomId('email').value;
  let password = getDomId('password').value;
  let datepicker = getDomId('datepicker').value;
  let luongCB = getDomId('luongCB').value;
  let chucvu = getDomId('chucvu').value;
  let gioLam = getDomId('gioLam').value;

  //VALIDATE Như thêm nhân viên
  if (tknv === "" || tenNV === "" || email === "" || password === "" || luongCB === "" || datepicker === "" || chucvu === "" || gioLam === "" ) {
    alert("Vui lòng nhập đầy đủ thông tin và không được bỏ trống");
    return;
  }

  if (luongCB < 1000000 || luongCB > 20000000) {
    alert("Lương không hợp lệ(1000000 < Lương < 20000000)");
    return;
  }

  if (gioLam < 80 || gioLam > 200) {
    alert("Giờ làm không hợp lệ(80 < giờ làm < 200)");
    return;
  }

  if (!/^[0-9]{4,6}$/.test(tknv)) {
    alert("Tài khoản phải 4-6 chữ số");
    return;
  }

  if (!/^[a-zA-ZÀ-ỹ\s]+$/.test(tenNV)) {
    alert("Tên phải là chữ");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert("Email sai định dạng");
    return;
  }

  if (!/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{6,10}$/.test(password)) {
    alert("Password 6-10 ký tự, có số, hoa, ký tự đặc biệt");
    return;
  }

  if (chucvu === "Chọn chức vụ") {
    alert("Chọn chức vụ hợp lệ");
    return;
  }

  for (var i = 0; i < dsNhanVien.length; i++) {
    if (dsNhanVien[i].tknv == tknv) {
      dsNhanVien[i].ten = getDomId('name').value;
      dsNhanVien[i].email = getDomId('email').value;
      dsNhanVien[i].password = getDomId('password').value;
      dsNhanVien[i].datepicker = getDomId('datepicker').value;
      dsNhanVien[i].luongCB = Number(getDomId('luongCB').value);
      dsNhanVien[i].chucvu = getDomId('chucvu').value;
      dsNhanVien[i].gioLam = Number(getDomId('gioLam').value);
      break;
    }
  }

  hienThiTable(dsNhanVien);
  dongModal();

  getDomId('tknv').disabled = false;
}
