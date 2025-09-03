// Classe principal Car
class Car {
  constructor(builder) {
    this._brand = builder.brand;
    this._model = builder.model;
    this._year = builder.year;
    this._engine = builder.engine;
    this._color = builder.color;
    this._gps = builder.gps;
  }

  // Getters (encapsulamento)
  get brand() { return this._brand; }
  get model() { return this._model; }
  get year() { return this._year; }
  get engine() { return this._engine; }
  get color() { return this._color; }
  get gps() { return this._gps; }

  // Método para exibir os detalhes do carro
  showDetails() {
    console.log(`
=== Detalhes do Carro ===
Marca: ${this.brand}
Modelo: ${this.model}
Ano: ${this.year}
Motor: ${this.engine}
Cor: ${this.color}
GPS Integrado: ${this.gps ? "Sim" : "Não"}
=========================
    `);
  }
}

// Builder para a classe Car
class CarBuilder {
  constructor() {
    // Valores padrão (podem ser sobrescritos)
    this.brand = "Genérico";
    this.model = "Modelo Padrão";
    this.year = new Date().getFullYear();
    this.engine = "1.0 Flex";
    this.color = "Prata";
    this.gps = false;
  }

  // Métodos de configuração (todos retornam this para encadeamento)

  setBrand(brand) {
    if (!brand) throw new Error("Marca não pode ser vazia.");
    this.brand = brand;
    return this;
  }

  setModel(model) {
    if (!model) throw new Error("Modelo não pode ser vazio.");
    this.model = model;
    return this;
  }

  setYear(year) {
    const currentYear = new Date().getFullYear();
    if (year < 1886 || year > currentYear + 2) {
      throw new Error(`Ano inválido: ${year}. Deve estar entre 1886 e ${currentYear + 2}.`);
    }
    this.year = year;
    return this;
  }

  setEngine(engine) {
    if (!engine) throw new Error("Motor deve ser especificado.");
    this.engine = engine;
    return this;
  }

  setColor(color) {
    if (!color) throw new Error("Cor inválida.");
    this.color = color;
    return this;
  }

  enableGPS() {
    this.gps = true;
    return this;
  }

  disableGPS() {
    this.gps = false;
    return this;
  }

  // Método final: constrói o objeto Car
  build() {
    return new Car(this);
  }
}

// Criando o primeiro carro com configurações completas
const car1 = new CarBuilder()
  .setBrand("Toyota")
  .setModel("Corolla Altis")
  .setYear(2024)
  .setEngine("2.0 Dynamic Force")
  .setColor("Preto Eclipse")
  .enableGPS()
  .build();

const car2 = new CarBuilder()
  .setBrand("Honda")
  .setModel("Civic Touring")
  .setYear(2023)
  .setEngine("1.5 Turbo 16V")
  .setColor("Prata Platinum")
  .disableGPS()
  .build();

car1.showDetails();
car2.showDetails();

