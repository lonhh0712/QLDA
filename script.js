const tableBody = document.getElementById("table_body");

subjects.forEach(item => {
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${item.stt}</td>
        <td>${item.ten}</td>
        <td>${item.loai}</td>
        <td>${item.hocky}</td>
        <td>${item.khoa}</td>
    `;
    
    tableBody.appendChild(row);
});