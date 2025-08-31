document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("bmiForm");
  const result = document.getElementById("bmiResult");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let height = parseFloat(document.getElementById("height").value) / 100;
    let weight = parseFloat(document.getElementById("weight").value);
    let bmi = (weight / (height * height)).toFixed(2);

    let category = "";
    if (bmi < 18.5) category = "Underweight";
    else if (bmi < 24.9) category = "Normal weight";
    else if (bmi < 29.9) category = "Overweight";
    else category = "Obesity";

    result.innerHTML = `Your BMI is <strong>${bmi}</strong> (${category})`;
  });
});
