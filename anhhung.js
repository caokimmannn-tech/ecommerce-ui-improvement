const tenAnhHung = "Cao Thị Kim Mẫn";
const mssv = "89244020066";

document.write(
  "Tôi tên là " + tenAnhHung + " — MSSV: " + mssv +
  " sẽ quyết tâm trở thành 1 anh hùng JS."
);

let level = 1;
let xp = 0;
const skillPoints = 5;

level++;
xp = 150 * (level - 1) + 200;

document.write("<br>" + tenAnhHung + " sẽ là Anh Hùng JavaScript");
document.write("<br>Cấp độ hiện tại của bạn là " + level);

let strength = 0.6 * skillPoints + 0.1 * xp;
let agility = 0.2 * skillPoints + 0.2 * xp;
let intel = 0.2 * skillPoints + 10 * level;

document.write("<br>Chỉ số strength của bạn là " + strength);
document.write("<br>LEVEL UP! Chúc mừng bạn lên cấp 3! XP +200");
xp += 200;

const tenNhap = prompt("Bạn tên gì?");

if (tenAnhHung === tenNhap) {
  console.log("Bạn có trí nhớ rất tốt!");
  intel += 5;
} else {
  console.log("Tên chính mình mà không nhớ sao?!");
  intel -= 5;
}

const luaChon = prompt(
  "Bạn muốn chọn phân cấp nào? a: Chiến Binh | b: Sát thủ | c: Thợ săn"
);
let phanCap = "";

switch (luaChon) {
  case "a":
    phanCap = "Chiến Binh";
    strength += 15;
    agility -= 10;
    intel += 5;
    break;
  case "b":
    phanCap = "Sát thủ";
    strength -= 15;
    agility += 10;
    intel += 5;
    break;
  case "c":
    phanCap = "Thợ săn";
    strength -= 15;
    intel += 15;
    break;
}

document.write("<br>LEVEL UP! Chúc mừng bạn lên cấp 4! XP +700");
xp += 700;

// Anh hùng vào trận ở cấp 5.
level = 5;
let health = level + 100;

console.log("Phân cấp:", phanCap);
console.log("Sức mạnh:", strength);
console.log("Né đòn:", agility);
console.log("Chí mạng:", intel);

// Chỉ số Rồng Già.
let dragonHealth = 600;
const dragonStr = 100;
const dragonAgi = 15;
const dragonInt = 80;
let gameContinue = true;

while (gameContinue) {
  // Anh hùng tấn công.
  const heroHit = Math.random() * 100 > dragonAgi;

  if (heroHit) {
    dragonHealth -= strength;
    alert("TRẢM LONG! Bạn gây sát thương " + strength + " điểm cho Rồng!");

    const heroCritical = Math.random() * 100 < intel;
    if (heroCritical) {
      const extraDamage = strength * 2;
      dragonHealth -= extraDamage;
      alert("CHÍ MẠNG! Bạn gây thêm " + extraDamage + " điểm sát thương cho Rồng!");
    }
  } else {
    alert("XÍ HỤT! Rồng đã lượn tránh được đòn tấn công của bạn!");
  }

  // Rồng phản công nếu còn máu.
  const dragonHit = Math.random() * 100 > agility;

  if (dragonHealth <= 0) {
    gameContinue = false;
    alert("CHIẾN THẮNG!!! Chúc mừng bạn đã chiến thắng!");
  } else if (dragonHit) {
    health -= dragonStr;
    alert("HỎA CẦU! Rồng gây sát thương " + dragonStr + " điểm cho bạn!");

    const dragonCritical = Math.random() * 100 < dragonInt;
    if (dragonCritical) {
      const extraDamage = dragonStr * 2;
      health -= extraDamage;
      alert("CHÍ MẠNG! Rồng gây thêm " + extraDamage + " điểm sát thương cho bạn!");
    }
  } else {
    alert("XÍ HỤT! Bạn đã tránh được đòn tấn công từ Rồng!");
  }

  if (health <= 0) {
    gameContinue = false;
    alert("THẤT BẠI! Bạn đã có tên trên menu món tối của Rồng: Hiệp sĩ nướng lá lốt!");
  }
}


