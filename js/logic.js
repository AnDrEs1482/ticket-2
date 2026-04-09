   function verifyWithdrawal() {
    let  totalBalance= Number(document.getElementById("totalBalance").value);
    let withdrawalAmount = Number(document.getElementById("withdrawalAmount").value);

    if (totalBalance < 0) {
        document.getElementById("balance").textContent = "blocked"
    } else if (withdrawalAmount > totalBalance) {
        document.getElementById("balance").textContent = "deny"
    }else if (totalBalance >= withdrawalAmount) {
        document.getElementById("balance").textContent = "approve"

    }
}
