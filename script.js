function calculateAge() {
    const dobInput = document.getElementById("birthday").value;
    const resultArea = document.getElementById("result");

    if (!dobInput) {
        resultArea.innerHTML = "<p style='color: #ef4444;'>Please select a valid date.</p>";
        return;
    }

    const birthDate = new Date(dobInput);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += lastMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    resultArea.innerHTML = `
        <div>
            <span class="age-number">${years}</span>
            <span class="age-label">Years Old</span>
        </div>
        <div style="margin-top: 10px; color: #64748b;">
            ${months} months and ${days} days
        </div>
    `;
}