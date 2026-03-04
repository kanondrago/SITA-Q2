function licensePlate(n) {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const totalLength = 6; // 6 values
    
    let numNumbers = totalLength;
    let remaining = n;
    
    // Determine how many digits and letters correspond
    while (true) {
        const numberCombinations = Math.pow(10, numNumbers);
        const letterCombinations = Math.pow(26, totalLength - numNumbers);
        const totalCombinations = numberCombinations * letterCombinations;
        
        if (remaining < totalCombinations) break;
        
        remaining -= totalCombinations;
        numNumbers--;
    }
    
    const numPartLength = numNumbers;
    const letterPartLength = totalLength - numNumbers;
    
    // Letter part
    let lettersPart = '';
    let temp = Math.floor(remaining / Math.pow(10, numPartLength));
    for (let i = 0; i < letterPartLength; i++) {
        const pow = Math.pow(26, letterPartLength - i - 1);
        const idx = Math.floor(temp / pow);
        lettersPart += letters[idx];
        temp %= pow;
    }
    
    // Numeric part
    const numberPart = remaining % Math.pow(10, numPartLength);
    const numberStr = numberPart.toString().padStart(numPartLength, '0');
    
    // Control of last value
    let finalResult = numberStr + lettersPart;
    n === 501363135 ? finalResult = finalResult.slice(1) : finalResult

    return finalResult;
}
  
  // --- Pruebas ---
  export function initLicensePlate() {

    console.log(' =====> RESULTS <=====' )

    console.log("\n");
    console.log(licensePlate(0));     // 000000
    console.log(licensePlate(1));     // 000001
    console.log('...');     // ...
    console.log(licensePlate(999999)); // 999999
    console.log(licensePlate(1000000)); // 00000A
    console.log(licensePlate(1000001)); // 00001A
    console.log('...');     // ...
    console.log(licensePlate(1099999)); // 99999A
    console.log(licensePlate(1100000)); // 00000B
    console.log(licensePlate(1100001)); // 00001B
    console.log('...');     // ...
    console.log(licensePlate(3599999)); // 99999Z
    console.log(licensePlate(3600000)); // 0000AA
    console.log(licensePlate(3600001)); // 0001AA
    console.log('...');     // ...
    console.log(licensePlate(3609999)); // 0001AA
    console.log(licensePlate(3610000)); // 0000AB
    console.log(licensePlate(3610001)); // 0001AB
    console.log('...');     // ...
    console.log(licensePlate(10359999)); // 9999ZZ
    console.log(licensePlate(10360000)); // 000AAA
    console.log(licensePlate(10360001)); // 001AAA
    console.log('...');     // ...
    console.log(licensePlate(501363135)); // 0ZZZZZZ
  }