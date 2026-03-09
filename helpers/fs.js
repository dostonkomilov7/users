const fs = require("node:fs");

const readFileCustom = (filePath) => {
  try {
    const data = JSON.parse(fs.readFileSync(filePath));
    return data;
  } catch (error) {
    console.log("Fayl o'qishda xatolik❌", error);
  }
};

const writeFileCustom = (filePath, data) => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 4));
    return "Fayl yozildi";
  } catch (error) {
    console.log("Fayl yozishda xatolik❌", error);
  }
};

module.exports = {
  writeFileCustom,
  readFileCustom,
};
