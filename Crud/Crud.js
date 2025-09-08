let data = [
    {id: 1, name: "Harsh", email: "harsh@gmail.com", number: "7480870953", address: "Lucknow, Uttar Pradesh"},
    {id: 2, name: "Rahul", email: "rahul@gmail.com", number: "9876543210", address: "Delhi, India"},
    {id: 3, name: "Ajay", email: "ajay@gmail.com", number: "9000000000", address: "Mumbai, India"}
];

function readAll() {
    localStorage.setItem("object", JSON.stringify(data));
    const tabledata = document.querySelector(".data_table");
    const object = localStorage.getItem('object');
    const objectdata = JSON.parse(object) || [];
    let elements = "";

    objectdata.forEach(record => {
        elements += `<tr>
            <td>${record.name}</td>
            <td>${record.email}</td>
            <td>${record.number}</td>
            <td>${record.address}</td>
            <td>
                <button class="edit" onclick="edit(${record.id})">Edit</button>
                <button class="delete" onclick="deleteRecord(${record.id})">Delete</button>
            </td>
        </tr>`;
    });

    tabledata.innerHTML = elements;
}

// Show Create Form
function create() {
    document.querySelector(".create_form").style.display = "flex";
    document.querySelector(".add_div").style.display = "none";
}

// Add New Record
function add() {
    const name = document.querySelector(".name").value.trim();
    const email = document.querySelector(".email").value.trim();
    const number = document.querySelector(".number").value.trim();
    const address = document.querySelector(".address").value.trim();

    if (name && email && number && address) {
        const newObj = {
            id: data.length ? data[data.length - 1].id + 1 : 1,
            name, email, number, address
        };
        data.push(newObj);

        document.querySelector(".create_form").reset();
        document.querySelector(".create_form").style.display = "none";
        document.querySelector(".add_div").style.display = "flex";

        readAll();
    } else {
        alert("Please fill all fields!");
    }
}

// Delete Record
function deleteRecord(id) {
    data = data.filter(record => record.id !== id);
    readAll();
}

// Edit Record 
function edit(id) {
    const record = data.find(item => item.id === id);
    if (record) {
        document.querySelector(".update_id").value = record.id;
        document.querySelector(".update_name").value = record.name;
        document.querySelector(".update_email").value = record.email;
        document.querySelector(".update_number").value = record.number;
        document.querySelector(".update_address").value = record.address;

        document.querySelector(".update_form").style.display = "flex";
        document.querySelector(".add_div").style.display = "none";
        document.querySelector(".create_form").style.display = "none";
    }
}

// Update Record
function update() {
    const id = parseInt(document.querySelector(".update_id").value);
    const name = document.querySelector(".update_name").value.trim();
    const email = document.querySelector(".update_email").value.trim();
    const number = document.querySelector(".update_number").value.trim();
    const address = document.querySelector(".update_address").value.trim();

    data = data.map(record => {
        if (record.id === id) {
            return { id, name, email, number, address };
        }
        return record;
    });

    document.querySelector(".update_form").reset();
    document.querySelector(".update_form").style.display = "none";
    document.querySelector(".add_div").style.display = "flex";

    readAll();
}
