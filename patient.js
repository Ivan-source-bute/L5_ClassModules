export class Patient {

  #name;
  #age;
  #hasInsurance;

  constructor(name, age, hasInsurance) {
    this.#name = name;
    this.#age = age;
    this.#hasInsurance = hasInsurance;
  }

  get name() {
    return this.#name;
  }

  set name(value) {
    if (typeof value !== "string") throw new Error("Имя должно быть строкой");
    this.#name = value;
  }

  get age() {
    return this.#age;
  }

  set age(value) {
    if (typeof value !== "number" || value <= 0)
      throw new Error("Возраст должен быть положительным числом");
    this.#age = value;
  }

  get hasInsurance() {
    return this.#hasInsurance;
  }

  set hasInsurance(value) {
    if (typeof value !== "boolean")
      throw new Error("Страховка должна быть булевым значением");
    this.#hasInsurance = value;
  }

  #activateInsurance() {
    this.#hasInsurance = true;
    console.log(`${this.#name} теперь имеет страховку.`);
  }

  show() {
    console.log("Информация о пациенте:");
    console.log(`Имя: ${this.#name}`);
    console.log(`Возраст: ${this.#age}`);
    console.log(`Наличие страховки: ${this.#hasInsurance}`);
  }

  delete() {
    Object.keys(this).forEach(key => delete this[key]);
    console.log("Экземпляр класса Patient удалён.");
  }

  copy() {
    console.log("Создана копия ссылки на объект");
    return this; 
  }

  static clone(patient) {
    console.log("Создан новый экземпляр (не === оригиналу)");
    return new Patient(patient.name, patient.age, patient.hasInsurance);
  }

  enableInsurance() {
    this.#activateInsurance();
  }
}
