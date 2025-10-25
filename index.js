import { HospitalPatient } from "./hospitalPatient.js";

const patients = [
  new HospitalPatient("Иван Иванов", 30, true, 205),
  new HospitalPatient("Мария Петрова", 25, false, 310)
];

patients.forEach(p => p.show());

console.log("\n--- Дополнительные демонстрации ---");
patients[1].enableInsurance();
patients[1].show();

const clone = HospitalPatient.clone(patients[0]);
clone.show();
console.log(clone === patients[0]);
