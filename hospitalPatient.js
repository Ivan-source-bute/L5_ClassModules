import { Patient } from "./patient.js";

export class HospitalPatient extends Patient {
  #roomNumber;

  constructor(name, age, hasInsurance, roomNumber) {
    super(name, age, hasInsurance);
    this.#roomNumber = roomNumber;
  }

  get roomNumber() {
    return this.#roomNumber;
  }

  set roomNumber(value) {
    if (typeof value !== "number" || value <= 0)
      throw new Error("Номер палаты должен быть положительным числом");
    this.#roomNumber = value;
  }

  show() {
    console.log("Информация о госпитальном пациенте:");
    console.log(`Имя: ${this.name}`);
    console.log(`Возраст: ${this.age}`);
    console.log(`Страховка: ${this.hasInsurance}`);
    console.log(`Палата: ${this.#roomNumber}`);
  }

  delete() {
    this.#roomNumber = null;
    console.log("Экземпляр класса HospitalPatient удалён.");
  }

  copy() {
    console.log("Создана копия ссылки госпитального пациента");
    return this;
  }

  static clone(patient) {
    console.log("Создан новый экземпляр госпитального пациента");
    return new HospitalPatient(
      patient.name,
      patient.age,
      patient.hasInsurance,
      patient.roomNumber
    );
  }
}
