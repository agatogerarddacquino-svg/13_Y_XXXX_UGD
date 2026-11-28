const lampu = {
  nyalakan(data) {
    console.log(`${this.nama} menyalakan lampu di ${data}.`);
  },
};

const kamera = {
  rekam(data) {
    console.log(`${this.nama} merekam area ${data}.`);
  },
};

const speaker = {
  putarMusik(data) {
    console.log(`${this.nama} memutar musik ${data}.`);
  },
};

function applyCapabilities(Kelas, ...kemampuan) {
  Object.assign(Kelas.prototype, ...kemampuan);
}

class SmartHub {
  constructor(nama) {
    this.nama = nama;
  }
}

class LampuPintar {
  constructor(nama) {
    this.nama = nama;
  }
}

// Terapkan kemampuan sesuai kebutuhan masing-masing class
applyCapabilities(SmartHub, lampu, kamera, speaker);
applyCapabilities(LampuPintar, lampu);

function jalankanTugas(perangkat, tugas, data) {
  if (typeof perangkat[tugas] !== "function") {
    throw new Error(`${perangkat.nama} tidak mendukung ${tugas}()`);
  }
  perangkat[tugas](data);
}

// Jalankan skenario: setiap uji dibungkus try-catch
console.log("=== SMART HOME DEVICE ROUTER ===");

const hub = new SmartHub("SmartHub_XXXX");
const lampuPintar = new LampuPintar("Lampu_XXXX");

const skenario = [
  [hub, "nyalakan", "Ruang Tamu"],
  [hub, "rekam", "Teras"],
  [lampuPintar, "nyalakan", "Ruang Tamu"],
  [lampuPintar, "rekam", "Teras"],
  [lampuPintar, "putarMusik", "Lagu Santai"],
];

for (const [perangkat, tugas, data] of skenario) {
  try {
    jalankanTugas(perangkat, tugas, data);
  } catch (error) {
    console.log("[GAGAL] " + error.message);
  }
}