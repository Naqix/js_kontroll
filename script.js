const name_input = document.getElementById("name_input");
const phone_input = document.getElementById("phone_input");
const create_btn = document.getElementById("create_btn");
const contact_list = document.getElementById("contact_list");
const del_all_btn = document.getElementById("del_btn");

const key = "contacts";

function save_contacts() {
  const list_items = document.querySelectorAll("#contact_list li");
  const contacts = [];

  list_items.forEach((li) => {
    const inputs = li.querySelectorAll("input");
    const name_value = inputs[0].value;
    const phone_value = inputs[1].value;

    contacts.push({ name: name_value, phone: phone_value});
  });

  localStorage.setItem(key, JSON.stringify(contacts));
}

function load_contacts() {
  const raw = localStorage.getItem(key);
  if (!raw) 
    return;

  const contacts = JSON.parse(raw);

  contacts.forEach((c) => {
    const contact_item = create_contact_item(c.name, c.phone);
    contact_list.appendChild(contact_item);
  });
}

function toggle_edit(name_field, phone_field, edit_btn) {
  const is_locked = name_field.disabled && phone_field.disabled;
  const error_msg = document.getElementById("error_msg");
  if (!error_msg) 
    return;

  if (is_locked) {
    name_field.disabled = false;
    phone_field.disabled = false;
    edit_btn.textContent = "Spara";
    error_msg.innerHTML = "";
    name_field.focus();
  } else if (name_field.value.length > 0 && phone_field.value.length > 0) {
    name_field.disabled = true;
    phone_field.disabled = true;
    edit_btn.textContent = "Ändra";
    error_msg.innerHTML = "";
    save_contacts();
  } else {
    error_msg.innerHTML = "Namn och Nummer måste ha minst 1 karaktär";
  }
}

function delete_contact(contact_item) {
  contact_item.remove();
  save_contacts();
}

function create_contact_item(name_value, phone_value) {
  const error_msg = document.getElementById("error_msg");
  if (!error_msg) 
    return;

  error_msg.innerHTML = "";

  const contact_item = document.createElement("li");

  const name_field = document.createElement("input");
  name_field.value = name_value;
  name_field.disabled = true;

  const phone_field = document.createElement("input");
  phone_field.value = phone_value;
  phone_field.disabled = true;

  const edit_btn = document.createElement("button");
  edit_btn.textContent = "Ändra";

  const delete_btn = document.createElement("button");
  delete_btn.textContent = "Radera";

  edit_btn.addEventListener("click", () => {
    toggle_edit(name_field, phone_field, edit_btn);
  });

  delete_btn.addEventListener("click", () => {
    delete_contact(contact_item);
  });

  contact_item.appendChild(name_field);
  contact_item.appendChild(phone_field);
  contact_item.appendChild(edit_btn);
  contact_item.appendChild(delete_btn);

  return contact_item;
}

function create_contact() {
  // utan trim kan man sätta white spaces vilket ig räknas som tomt endå.
  const name_value = name_input.value.trim();
  const phone_value = phone_input.value.trim();
  const error_msg = document.getElementById("error_msg");
  if (!error_msg) 
    return;

  if (!name_value || !phone_value) {
    error_msg.innerHTML = "Namn och Nummer måste ha minst 1 karaktär";
    return;
  }

  const contact_item = create_contact_item(name_value, phone_value);
  contact_list.appendChild(contact_item);

  save_contacts();

  name_input.value = "";
  phone_input.value = "";
  name_input.focus();
}

function del_list() {
  if (!contact_list) 
    return;

  contact_list.innerHTML = "";
  localStorage.removeItem(key);

  const error_msg = document.getElementById("error_msg");
  if (error_msg)
     error_msg.innerHTML = "";
}

create_btn.addEventListener("click", () => {
  create_contact();
});

del_all_btn.addEventListener("click", () => {
  del_list();
});

load_contacts();