   function verifyWithdrawal() {
    let  balance= Number(document.getElementById("balance").value);
    let withdrawalAmount = Number(document.getElementById("withdrawalAmount").value);

    if (balance < 0) {
        document.getElementById("status").textContent = "blocked"
    } else if (withdrawalAmount > balance) {
        document.getElementById("status").textContent = "deny"
    }else if (balance >= withdrawalAmount) {
        document.getElementById("status").textContent = "approve"

    }
}
