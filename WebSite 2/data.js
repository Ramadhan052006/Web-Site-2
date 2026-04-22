function cekNilai(){

            let nilaiInput = document.getElementById("nilaiInput").value;
            let hasil = document.getElementById("hasil");

            let nilai = parseInt(nilaiInput);

            if (nilai >= 75) {
                hasil.innerHTML = "Anda Lulus";
            } else {
                hasil.innerHTML = "Anda Tidak Lulus";
            }
        }