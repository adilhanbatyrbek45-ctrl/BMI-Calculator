function validateForm() {
    const weight = Number(document.getElementById("weight").value);
    const height = Number(document.getElementById("height").value);

    if (!Number.isFinite(weight) || weight <= 0) {
        alert("Please enter a valid weight greater than 0.");
        return false;
    }

    if (!Number.isFinite(height) || height <= 0) {
        alert("Please enter a valid height greater than 0.");
        return false;
    }

    return true;
}


