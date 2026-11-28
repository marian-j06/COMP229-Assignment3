// All the requests to the backend for contact messages

// CREATE - send a contact message (anyone)
const create = async (contact) => {
  try {
    let response = await fetch("/api/contacts", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(contact),
    });
    return response.json();
  } catch (err) {
    console.log(err);
  }
};

// LIST - get all messages (Admin only, needs the token)
const list = async (credentials, signal) => {
  try {
    let response = await fetch("/api/contacts", {
      method: "GET",
      signal: signal,
      headers: {
        Accept: "application/json",
        Authorization: "Bearer " + credentials.t,
      },
    });
    return response.json();
  } catch (err) {
    console.log(err);
  }
};

// READ - get one message (Admin only, needs the token)
const read = async (params, credentials, signal) => {
  try {
    let response = await fetch("/api/contacts/" + params.contactId, {
      method: "GET",
      signal: signal,
      headers: {
        Accept: "application/json",
        Authorization: "Bearer " + credentials.t,
      },
    });
    return response.json();
  } catch (err) {
    console.log(err);
  }
};

// UPDATE - change a message (Admin only, needs the token)
const update = async (params, credentials, contact) => {
  try {
    let response = await fetch("/api/contacts/" + params.contactId, {
      method: "PUT",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: "Bearer " + credentials.t,
      },
      body: JSON.stringify(contact),
    });
    return response.json();
  } catch (err) {
    console.log(err);
  }
};

// DELETE - remove a message (Admin only, needs the token)
const remove = async (params, credentials) => {
  try {
    let response = await fetch("/api/contacts/" + params.contactId, {
      method: "DELETE",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: "Bearer " + credentials.t,
      },
    });
    return response.json();
  } catch (err) {
    console.log(err);
  }
};

export { create, list, read, update, remove };