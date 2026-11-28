// All the requests to the backend for qualifications (education)

// CREATE - add a qualification (Admin only, needs the token)
const create = async (credentials, qualification) => {
  try {
    let response = await fetch("/api/qualifications", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: "Bearer " + credentials.t,
      },
      body: JSON.stringify(qualification),
    });
    return response.json();
  } catch (err) {
    console.log(err);
  }
};

// LIST - get all qualifications (anyone)
const list = async (signal) => {
  try {
    let response = await fetch("/api/qualifications", {
      method: "GET",
      signal: signal,
    });
    return response.json();
  } catch (err) {
    console.log(err);
  }
};

// READ - get one qualification (anyone)
const read = async (params, signal) => {
  try {
    let response = await fetch("/api/qualifications/" + params.qualificationId, {
      method: "GET",
      signal: signal,
    });
    return response.json();
  } catch (err) {
    console.log(err);
  }
};

// UPDATE - change a qualification (Admin only, needs the token)
const update = async (params, credentials, qualification) => {
  try {
    let response = await fetch("/api/qualifications/" + params.qualificationId, {
      method: "PUT",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: "Bearer " + credentials.t,
      },
      body: JSON.stringify(qualification),
    });
    return response.json();
  } catch (err) {
    console.log(err);
  }
};

// DELETE - remove a qualification (Admin only, needs the token)
const remove = async (params, credentials) => {
  try {
    let response = await fetch("/api/qualifications/" + params.qualificationId, {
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