#include <OneWire.h>
#include <DallasTemperature.h>

// --- PIN DEFINITIONS ---
#define PIN_TEMP 4      // DS18B20 Data pin
#define PIN_PH 34       // Analog pin for pH Sensor
#define PIN_TDS 35      // Analog pin for TDS/EC Sensor
#define PIN_AMMONIA 32  // Analog pin for Ammonia Sensor
#define PIN_TURBIDITY 33// Analog pin for Turbidity Sensor
#define PIN_RELAY 2     // Digital pin for Pump Relay
#define PIN_LED 5       // Digital pin for Warning LED
#define PIN_BUZZER 18   // Digital pin for Warning Buzzer

// --- SENSOR SETUP ---
OneWire oneWire(PIN_TEMP);
DallasTemperature sensors(&oneWire);

// --- VARIABLES ---
float temperature = 0.0;
float phValue = 0.0;
int tdsValue = 0;
float ecValue = 0.0;
float salinityValue = 0.0;
float ammoniaValue = 0.0;
float turbidityValue = 0.0;
int wqiScore = 100;

void setup() {
  Serial.begin(115200);
  Serial.println("System Initializing...");

  pinMode(PIN_RELAY, OUTPUT);
  pinMode(PIN_LED, OUTPUT);
  pinMode(PIN_BUZZER, OUTPUT);
  digitalWrite(PIN_RELAY, LOW);
  digitalWrite(PIN_LED, LOW);
  digitalWrite(PIN_BUZZER, LOW);

  sensors.begin();
  analogReadResolution(12);

  Serial.println("Sensors Ready. Starting Telemetry...");
  delay(2000);
}

void loop() {
  // 1. READ TEMPERATURE
  sensors.requestTemperatures();
  temperature = sensors.getTempCByIndex(0);

  // 2. READ pH (0.0 - 14.0)
  int phRaw = analogRead(PIN_PH);
  phValue = (phRaw / 4095.0) * 14.0;

  // 3. READ TDS & CALCULATE EC + SALINITY
  int tdsRaw = analogRead(PIN_TDS);
  tdsValue = map(tdsRaw, 0, 4095, 0, 1000);
  ecValue = tdsValue * 2.0;               // EC in µS/cm
  salinityValue = tdsValue / 1000.0;      // Salinity in ppt

  // 4. READ AMMONIA (0.0 - 5.0 ppm)
  int ammoniaRaw = analogRead(PIN_AMMONIA);
  ammoniaValue = (ammoniaRaw / 4095.0) * 5.0;

  // 5. READ TURBIDITY (0 - 100 NTU)
  int turbidityRaw = analogRead(PIN_TURBIDITY);
  turbidityValue = (turbidityRaw / 4095.0) * 100.0;

  // 6. CALCULATE WQI
  calculateWQI();

  // 7. MITIGATION LOGIC
  if (wqiScore <= 50) {
    digitalWrite(PIN_RELAY, HIGH);
    digitalWrite(PIN_LED, HIGH);
    tone(PIN_BUZZER, 1000); // 1KHz sound
    Serial.println("!!! ALERT: WQI Critical. Emergency Pump ACTIVATED !!!");
  } else {
    digitalWrite(PIN_RELAY, LOW);
    digitalWrite(PIN_LED, LOW);
    noTone(PIN_BUZZER);
  }

  // 8. PRINT TELEMETRY
  printTelemetry();

  delay(2000);
}

// --- HELPER FUNCTIONS ---

void calculateWQI() {
  float score = 100.0;
  float ammoniaPenalty = ammoniaValue * 40.0;
  float phPenalty = abs(phValue - 7.0) * 15.0;
  float tempPenalty = abs(temperature - 27.0) * 5.0;
  float tdsPenalty = tdsValue > 400 ? (tdsValue - 400) * 0.05 : 0;
  float turbidityPenalty = turbidityValue > 5.0 ? (turbidityValue - 5.0) * 2.0 : 0;
  
  float totalPenalty = ammoniaPenalty + phPenalty + tempPenalty + tdsPenalty + turbidityPenalty;
  score = score - totalPenalty;
  
  if (score < 0) score = 0;
  wqiScore = (int)score;
}

void printTelemetry() {
  Serial.println("----------------------------------------");
  Serial.print("Temperature : "); Serial.print(temperature); Serial.println(" C");
  Serial.print("pH Level    : "); Serial.print(phValue); Serial.println();
  Serial.print("TDS         : "); Serial.print(tdsValue); Serial.println(" ppm");
  Serial.print("EC (DHL)    : "); Serial.print(ecValue); Serial.println(" uS/cm");
  Serial.print("Salinity    : "); Serial.print(salinityValue); Serial.println(" ppt");
  Serial.print("Ammonia     : "); Serial.print(ammoniaValue); Serial.println(" ppm");
  Serial.print("Turbidity   : "); Serial.print(turbidityValue); Serial.println(" NTU");
  Serial.print("WQI SCORE   : "); Serial.print(wqiScore); Serial.println(" / 100");
  Serial.print("Pump Status : "); Serial.println(digitalRead(PIN_RELAY) == HIGH ? "ON" : "OFF");
  Serial.println("----------------------------------------");
}
