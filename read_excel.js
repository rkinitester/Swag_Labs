const XLSX = require('xlsx');

// Read Test_Scenarios.xlsx
console.log('='.repeat(80));
console.log('TEST SCENARIOS FILE: C:\\Users\\Coder_Radhika\\Test_Scenarios.xlsx');
console.log('='.repeat(80));

try {
  const testScenariosWB = XLSX.readFile('C:\\Users\\Coder_Radhika\\Test_Scenarios.xlsx');
  const testScenariosSheets = testScenariosWB.SheetNames;
  
  testScenariosSheets.forEach(sheetName => {
    console.log(`\nSheet: ${sheetName}`);
    console.log('-'.repeat(80));
    const ws = testScenariosWB.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(ws);
    console.log(JSON.stringify(data, null, 2));
  });
} catch (err) {
  console.log('Error reading Test_Scenarios.xlsx:', err.message);
}

// Read Testcases.xlsx
console.log('\n\n');
console.log('='.repeat(80));
console.log('TEST CASES FILE: C:\\Users\\Coder_Radhika\\Testcases.xlsx');
console.log('='.repeat(80));

try {
  const testcasesWB = XLSX.readFile('C:\\Users\\Coder_Radhika\\Testcases.xlsx');
  const testcasesSheets = testcasesWB.SheetNames;
  
  testcasesSheets.forEach(sheetName => {
    console.log(`\nSheet: ${sheetName}`);
    console.log('-'.repeat(80));
    const ws = testcasesWB.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(ws);
    console.log(JSON.stringify(data, null, 2));
  });
} catch (err) {
  console.log('Error reading Testcases.xlsx:', err.message);
}
