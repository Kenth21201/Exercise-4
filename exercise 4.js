
function checkBalance(balance, amount) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (balance >= amount) {
        resolve("Balance is sufficient.");
      } else {
        reject("Insufficient funds.");
      }
    }, 500);
  });
}


function deductAmount(balance, amount) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      
      const fail = Math.random() < 0.05;
      if (fail) {
        reject("Deduction failed due to technical error.");
      } else {
        const newBalance = balance - amount;
        resolve(newBalance);
      }
    }, 500);
  });
}


function confirmTransaction() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      
      const fail = Math.random() < 0.05;
      if (fail) {
        reject("Transaction confirmation failed.");
      } else {
        resolve("Transaction complete.");
      }
    }, 500);
  });
}


function transferMoney(balance, amount) {
  checkBalance(balance, amount)
    .then(msg => {
      console.log(msg);
      return deductAmount(balance, amount);
    })
    .then(newBalance => {
      console.log("Amount deducted. New balance:", newBalance);
      return confirmTransaction();
    })
    .then(successMessage => {
      console.log(successMessage);
    })
    .catch(error => {
      console.error("Transaction failed:", error);
    });
}


transferMoney(1000, 300);  
