// Fungsi Permainan
function myGame() {
    let mulai;
    let skor = 0;
    let nyawa = 3; // Fitur Baru: Pemain punya 3 kali kesempatan salah
    
    // Fitur Baru: Meminta nama pemain di awal game
    let namaPemain = prompt("Sebelum bermain, siapa namamu?");
    if (!namaPemain) {
        namaPemain = "Player"; // Nama default jika pemain mengosongkan input
    }
    
    alert("Halo " + namaPemain + "! Selamat datang di game tebak-tebakan. Kamu memiliki " + nyawa + " nyawa.");

    while (nyawa > 0) { // Game berjalan selama nyawa masih ada
        let lanjut = confirm("Lanjutkan Bermain?");
        
        if (lanjut == true) {
            // --- Pertanyaan Pertama ---
            let quest1 = prompt("Pertanyaan 1: 2 + 2 = ?");
            if (quest1 == 4) {
                alert("Benarr, " + namaPemain + "!");
                skor += 50;
            } else {
                nyawa--; // Nyawa berkurang 1 jika salah
                alert("Yahh salah! Nyawa kamu berkurang. Sisa nyawa: " + nyawa);
                if (nyawa === 0) break; // Keluar loop jika nyawa habis
            }

            // --- Pertanyaan Kedua ---
            let quest2 = prompt("Pertanyaan 2: 9 * 12 = ?");
            if (quest2 == 108) {
                alert("Benarr lagii!");
                skor += 50;
                alert("Horee! Semua pertanyaan berhasil dilewati!");
                break; // Game selesai dengan kemenangan
            } else {
                nyawa--; // Nyawa berkurang 1 jika salah
                alert("Yahh salah! Nyawa kamu berkurang. Sisa nyawa: " + nyawa);
                if (nyawa === 0) break;
            }
            
        } else {
            mulai = "Kamu memilih berhenti bermain.";
            alert(mulai);
            break;
        }
    }

    // --- Halaman Akhir (Game Over / Menang) ---
    if (nyawa === 0) {
        alert("Game Over, " + namaPemain + "! Kamu kehabisan nyawa.");
    } else {
        alert("Selamat " + namaPemain + ", kamu memenangkan game ini!");
    }
    
    alert("Total Skor Akhir Kamu: " + skor);
}