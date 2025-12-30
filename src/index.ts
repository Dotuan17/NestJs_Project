class Engine {
  engineName: string;
  constructor(engineName: string) {
    this.engineName = engineName;
  }
  startEngine() {
    console.log(`Engine ${this.engineName} started.`);
  }
}

const myEngine = new Engine("V8");
myEngine.startEngine();