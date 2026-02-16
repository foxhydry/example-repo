function deskriminan() {
  let informasi = "";
  let the_final_result = "";
  let variabelB = parseInt(document.getElementById("varB").value);
  let variabelA = parseInt(document.getElementById("varA").value);
  let variabelC = parseInt(document.getElementById("varC").value);
  let pangkat = variabelB * variabelB;
  let result = pangkat - 4 * variabelA * variabelC;

  if (result > 0) {
    informasi = "memiliki dua akar yang berlainan";
  } else if (result == 0) {
    informasi = "memiliki dua akar yang sama";
  } else {
    informasi = "memiliki angka imajiner";
  }
  document.getElementById("result").innerText = result;
  document.getElementById("informasi").innerText = informasi;
}
