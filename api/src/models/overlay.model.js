const fs = require("fs");
const path = require("path");
const { parse } = require("csv-parse");

const fileCoordinatesList = [];

function parseCSVFile() {
  return new Promise((resolve, reject) => {
    fs.createReadStream(
      path.join(__dirname, "..", "data_samples", "valid_sample.csv")
    )
      .pipe(
        parse({
          comment: "#",
          columns: true,
        })
      )
      .on("data", (data) => {
        fileCoordinatesList.push(data);
      })
      .on("error", (err) => {
        console.log(err);
        reject(err);
      })
      .on("end", () => {
        console.log(`${fileCoordinatesList.length} coordinates found!`);
        resolve();
      });
  });
}
async function getCSVCoordinates() {
  await parseCSVFile();
  return fileCoordinatesList;
}

module.exports = {
  getCSVCoordinates,
};
